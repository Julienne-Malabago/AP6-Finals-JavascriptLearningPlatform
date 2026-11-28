
import 'dotenv/config';
import express from 'express';
import sess from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import bcrypt from 'bcryptjs';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { less } from './public/lessons.js';
import { pattTops } from './public/design-patterns.js';
import { pool } from './db/database.js';
import { ass, gradAss, drillPassed, drillPassPercent } from './public/assessments.js';

const root = path.dirname(
  fileURLToPath(import.meta.url)
);

if (
  !process.env.DATABASE_URL ||
  !process.env.SESSION_SECRET ||
  process.env.SESSION_SECRET.length < 32
) {
  throw new Error(
    'Set DATABASE_URL and a SESSION_SECRET ' +
    'of at least 32 characters in .env'
  );
}

await pool.query(
  await readFile(
    path.join(root, 'db/schema.sql'),
    'utf8'
  )
);

const app = express();

app.disable('x-powered-by');

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(
  express.json({
    limit: '250kb'
  })
);

const PgStore = connectPgSimple(sess);

app.use(
  sess({
    store: new PgStore({
      pool,
      createTableIfMissing: true
    }),

    secret: process.env.SESSION_SECRET,

    resave: false,
    saveUninitialized: false,

    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 86400000
    }
  })
);

const authLimiter = rateLimit({
  windowMs: 15 * 60000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false
});

const normalize = email =>
  String(email || '').trim().toLowerCase();

const publicStu = r => ({
  id: r.id,
  name: r.name,
  email: r.email,
  avatar: r.avatar || null
});

// REGISTER
app.post(
  '/api/register',
  authLimiter,
  async (req, res) => {
    const name =
      String(req.body.name || '').trim();

    const email =
      normalize(req.body.email);

    const pass =
      String(req.body.password || '');

    if (
      name.length < 2 ||
      name.length > 100 ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      email.length > 255 ||
      pass.length < 8 ||
      pass.length > 128
    ) {
      return res.status(400).json({
        error:
          'Enter a name, valid email, and ' +
          'password of 8–128 characters.'
      });
    }

    try {
      const hash = await bcrypt.hash(pass, 12);

      const { rows } = await pool.query(
        `INSERT INTO students
         (name, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, avatar`,
        [name, email, hash]
      );

      req.session.regenerate(err => {
        if (err) {
          return res.status(500).json({
            error: 'Session error'
          });
        }

        req.session.studentId = rows[0].id;

        res.status(201).json({
          student: publicStu(rows[0])
        });
      });
    } catch (err) {
      if (err.code === '23505') {
        return res.status(409).json({
          error: 'Email already registered.'
        });
      }

      console.error(err);

      res.status(500).json({
        error: 'Registration failed.'
      });
    }
  }
);

// LOGIN
app.post(
  '/api/login',
  authLimiter,
  async (req, res) => {
    const email = normalize(req.body.email);

    const pass =
      String(req.body.password || '');

    if (!email || !pass) {
      return res.status(400).json({
        error: 'Email and password required.'
      });
    }

    try {
      const { rows } = await pool.query(
        'SELECT * FROM students WHERE email=$1',
        [email]
      );

      if (
        !rows[0] ||
        !(await bcrypt.compare(
          pass,
          rows[0].password_hash
        ))
      ) {
        return res.status(401).json({
          error: 'Invalid email or password.'
        });
      }

      req.session.regenerate(err => {
        if (err) {
          return res.status(500).json({
            error: 'Session error'
          });
        }

        req.session.studentId = rows[0].id;

        res.json({
          student: publicStu(rows[0])
        });
      });
    } catch (err) {
      console.error(err);

      res.status(500).json({
        error: 'Login failed.'
      });
    }
  }
);

// LOGOUT
app.post('/api/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({
        error: 'Logout failed.'
      });
    }

    res.clearCookie('connect.sid');

    res.json({ ok: true });
  });
});

const requireStu = (req, res, nxt) =>
  req.session.studentId
    ? nxt()
    : res.status(401).json({
        error: 'Sign in first.'
      });

// CURRENT STUDENT
app.get(
  '/api/me',
  requireStu,
  async (req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT id, name, email, avatar
         FROM students
         WHERE id=$1`,
        [req.session.studentId]
      );

      if (!rows[0]) {
        return res.status(401).json({
          error: 'Session expired.'
        });
      }

      res.json({
        student: publicStu(rows[0])
      });
    } catch (err) {
      console.error(err);

      res.status(500).json({
        error: 'Unable to load account.'
      });
    }
  }
);

// Update only the signed-in student's account.
app.patch('/api/profile', requireStu, async (req, res) => {
  const name = String(req.body.name || '').trim();
  const av = req.body.avatar;
  if (av !== undefined && av !== null &&
      (typeof av !== 'string' || av.length > 220000 ||
       !/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(av))) {
    return res.status(400).json({ error: 'Choose a valid profile picture.' });
  }
  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: 'Use a name of 2–100 characters.' });
  }
  try {
    const { rows } = await pool.query(
      'UPDATE students SET name=$1, avatar=CASE WHEN $3 THEN $4 ELSE avatar END WHERE id=$2 RETURNING id, name, email, avatar',
      [name, req.session.studentId, av !== undefined, av || null]
    );
    if (!rows[0]) return res.status(401).json({ error: 'Session expired.' });
    res.json({ student: publicStu(rows[0]) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Unable to save profile.' });
  }
});

app.put('/api/password', requireStu, authLimiter, async (req, res) => {
  const { currentPassword: curPass, newPassword: newPass, confirmPassword: confirmPass } = req.body;
  if (typeof curPass !== 'string' || !curPass ||
      typeof newPass !== 'string' || newPass.length < 8 ||
      newPass.length > 128 || Buffer.byteLength(newPass, 'utf8') > 72) {
    return res.status(400).json({ error: 'Enter your current password and a new password of 8–128 characters (at most 72 UTF-8 bytes).' });
  }
  if (newPass !== confirmPass) {
    return res.status(400).json({ error: 'New passwords do not match.' });
  }
  try {
    const { rows } = await pool.query('SELECT password_hash FROM students WHERE id=$1', [req.session.studentId]);
    if (!rows[0]) return res.status(401).json({ error: 'Session expired.' });
    if (!await bcrypt.compare(curPass, rows[0].password_hash)) {
      return res.status(400).json({ error: 'Current password is incorrect.' });
    }
    const hash = await bcrypt.hash(newPass, 12);
    const out = await pool.query('UPDATE students SET password_hash=$1 WHERE id=$2 AND password_hash=$3', [hash, req.session.studentId, rows[0].password_hash]);
    if (!out.rowCount) return res.status(409).json({ error: 'Password changed. Please try again.' });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Unable to change password.' });
  }
});

// LOAD STUDENT PROGRESS
app.get(
  '/api/progress',
  requireStu,
  async (req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT lesson_id
         FROM lesson_progress
         WHERE student_id=$1
         ORDER BY lesson_id`,
        [req.session.studentId]
      );

      const grades = await pool.query(
        'SELECT chapter, mode, answers, score, total FROM assessment_results WHERE student_id=$1',
        [req.session.studentId]
      );
      res.json({
        completed: rows.map(r => r.lesson_id),
        assessmentResults: grades.rows
      });
    } catch (err) {
      console.error(err);

      res.status(500).json({
        error: 'Unable to load progress.'
      });
    }
  }
);

// CHAPTER 1 LESSON ORDER
const basOrder = [
  'what-is-js',
  'variables',
  'datatypes',
  'objects',
  'object-types',
  'arrays',
  'array-types',
  'functions',
  'function-types'
].map(id => 'basic-' + id);

// CHAPTER 2 LESSON ORDER
const factOrder = less
  .filter(unit => unit.chapter === 2)
  .map(unit => unit.id);

const chOrders = [basOrder, factOrder, pattTops.map(top => top.id)];

app.put('/api/assessments/:chapter/:mode', requireStu, async (req, res) => {
  const ch = Number(req.params.chapter);
  const mode = req.params.mode;
  if (!Number.isInteger(ch) || !chOrders[ch - 1] || !['drill', 'quiz'].includes(mode)) {
    return res.status(400).json({ error: 'Invalid assessment.' });
  }
  const quest = ass[ch][mode];
  const ans = req.body?.answers;
  if (!Array.isArray(ans) || ans.length !== quest.length ||
      !quest.every(([, ...picks], idx) => picks.includes(ans[idx]))) {
    return res.status(400).json({ error: 'Select one answer for each question.' });
  }
  try {
    const stuId = req.session.studentId;
    const { rows } = await pool.query('SELECT lesson_id FROM lesson_progress WHERE student_id=$1', [stuId]);
    const doneLess = new Set(rows.map(row => row.lesson_id));
    if (!chOrders.slice(0, ch).flat().every(id => doneLess.has(id))) {
      return res.status(409).json({ error: 'Finish the chapter lessons to unlock this assessment.' });
    }
    if (mode === 'quiz') {
      const { rows: [drill] } = await pool.query(
        "SELECT score, total FROM assessment_results WHERE student_id=$1 AND chapter=$2 AND mode='drill'",
        [stuId, ch]
      );
      if (!drillPassed(drill)) {
        return res.status(409).json({ error: `Pass the drill with at least ${drillPassPercent}% to take the quiz.` });
      }
    }
    const pts = gradAss(quest, ans).filter(Boolean).length;
    const saved = await pool.query(
      `INSERT INTO assessment_results (student_id, chapter, mode, answers, score, total)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (student_id, chapter, mode) DO UPDATE
       SET answers=EXCLUDED.answers, score=EXCLUDED.score, total=EXCLUDED.total
       WHERE assessment_results.mode='drill'
         AND assessment_results.score * 100 < assessment_results.total * $7::integer`,
      [stuId, ch, mode, JSON.stringify(ans), pts, quest.length, drillPassPercent]
    );
    if (saved.rowCount === 0) {
      return res.status(409).json({ error: 'This assessment is already complete. Reopen it to view your saved results.' });
    }
    res.json({ chapter: ch, mode, answers: ans, score: pts, total: quest.length });
  } catch (oops) {
    console.error(oops);
    res.status(500).json({ error: 'Unable to save your assessment.' });
  }
});

// COMPLETE LESSON
app.put(
  '/api/progress/:lessonId',
  requireStu,
  async (req, res) => {
    const lessId = req.params.lessonId;

    const chIdx = chOrders.findIndex(order => order.includes(lessId));
    const order = chOrders[chIdx];

    if (!order) {
      return res.status(400).json({
        error: 'Invalid lesson.'
      });
    }

    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      // Prevent simultaneous progress updates
      // from bypassing the required lesson order.
      await client.query(
        `SELECT id
         FROM students
         WHERE id=$1
         FOR UPDATE`,
        [req.session.studentId]
      );

      const { rows } = await client.query(
        `SELECT lesson_id
         FROM lesson_progress
         WHERE student_id=$1`,
        [req.session.studentId]
      );

      const done = new Set(
        rows.map(row => row.lesson_id)
      );

      const idx = order.indexOf(lessId);
      const prerequisite = chOrders.slice(0, chIdx)
        .findIndex(prior => !prior.every(id => done.has(id)));
      if (prerequisite !== -1) {
        await client.query('ROLLBACK');
        return res.status(409).json({
          error: `Complete Chapter ${prerequisite + 1} before starting Chapter ${chIdx + 1}.`
        });
      }

      // The previous lesson must be completed first.
      if (
        idx > 0 &&
        !done.has(order[idx - 1])
      ) {
        await client.query('ROLLBACK');

        return res.status(409).json({
          error:
            'Complete the previous lesson first.'
        });
      }

      // Save completion permanently.
      // Repeating a completion request does not
      // remove or duplicate progress.
      await client.query(
        `INSERT INTO lesson_progress
         (student_id, lesson_id)
         VALUES ($1, $2)
         ON CONFLICT DO NOTHING`,
        [req.session.studentId, lessId]
      );

      await client.query('COMMIT');

      res.json({ ok: true });
    } catch (err) {
      await client.query('ROLLBACK');

      console.error(err);

      res.status(500).json({
        error: 'Unable to save progress.'
      });
    } finally {
      client.release();
    }
  }
);

// No DELETE progress route is provided.
// Students cannot undo lesson completion.

app.use('/api', (_rq, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use(
  express.static(
    path.join(root, 'public')
  )
);

app.listen(
  Number(process.env.PORT || 3000),
  () => {
    console.log(
      `Learning platform: http://localhost:${process.env.PORT || 3000}`
    );
  }
);
