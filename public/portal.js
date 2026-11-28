
import { less } from './lessons.js';
import { pattTops, sings, stratChara, stratApp } from './design-patterns.js';
import { ass, gradAss, drillPassed, drillPassPercent } from './assessments.js';

const $ = id => document.getElementById(id);

const basIds = [
    'what-is-js',
    'variables',
    'datatypes',
    'objects',
    'object-types',
    'arrays',
    'array-types',
    'functions',
    'function-types'
];

const factories = less.filter(
    unit => unit.chapter === 2
);

let stu = null;
let doneLess = new Set();
let assRes = new Map();

let activeBas = 'home';
let activeFact = factories[0] || null;

// Show screen 
function showScr(name) {
    if (name === 'chapterTwo' && !basIds.every(id => doneLess.has('basic-' + id))) return;
    if (name === 'chapterThree' && (!basIds.every(id => doneLess.has('basic-' + id)) ||
        !factories.every(unit => doneLess.has(unit.id)))) return;
    const views = [
        'authView',
        'dashboardView',
        'chapterOne',
        'chapterTwo',
        'chapterThree',
        'assessmentView'
    ];

    views.forEach(id => {
        $(id).hidden = id !== name;
    });

    window.scrollTo(0, 0);
}

// Update user progress like chapter unlocks and buttons
function updDash() {
    const chTwoUnlocked = basIds.every(id => doneLess.has('basic-' + id));
    document.querySelectorAll('[data-open="2"]').forEach(btn => {
        btn.disabled = !chTwoUnlocked;
        btn.textContent = chTwoUnlocked ? 'Open Chapter 2' : 'Finish Chapter 1 to unlock';
        btn.title = chTwoUnlocked ? '' : 'Complete every Chapter 1 lesson first';
    });
    const chThreeUnlocked = chTwoUnlocked && factories.every(unit => doneLess.has(unit.id));
    const openPatts = document.querySelector('[data-open="3"]');
    openPatts.disabled = !chThreeUnlocked;
    openPatts.textContent = chThreeUnlocked ? 'Open Chapter 3' : 'Finish Chapter 2 to unlock';
    const pattsDone = pattTops.filter(top => doneLess.has(top.id)).length;
    $('patternsProgress').textContent = `${pattsDone} of ${pattTops.length} lessons completed`;
    $('patternsBar').style.width = (pattsDone / pattTops.length * 100) + '%';
    renderChOverview('patterns', pattTops);
    const basDone = basIds.filter(
        id => doneLess.has('basic-' + id)
    ).length;

    const factDone = factories.filter(
        unit => doneLess.has(unit.id)
    ).length;
    const finished = [chTwoUnlocked, chThreeUnlocked, pattsDone === pattTops.length];
    renderAssRows(finished);

    renderChOverview('basic', basIds.map((id, i) => ({id:'basic-'+id,title:['What is JavaScript?', 'Variables', 'Data types', 'Objects', 'Object types', 'Arrays', 'Array types', 'Functions', 'Function types'][i]})));
    renderChOverview('factory', factories);

    $('basicProgress').textContent =
        `${basDone} of ${basIds.length} lessons completed`;

    $('factoryProgress').textContent =
        `${factDone} of ${factories.length} lessons completed`;

    $('basicBar').style.width =
        (basDone / basIds.length * 100) + '%';

    $('factoryBar').style.width =
        (
            factories.length
                ? factDone / factories.length * 100
                : 0
        ) + '%';
}

function renderChOverview(prefix, tops) {
    const card = $(prefix + 'Progress').closest('.chapter-card');
    let overview = card.querySelector('.chapter-overview');
    if (!overview) {
        overview = document.createElement('section');
        overview.className = 'chapter-overview';
        overview.innerHTML = '<div class="chapter-visual"><div class="chapter-ring" aria-hidden="true"><span></span></div><div><strong class="chapter-percent"></strong><small>of this chapter completed</small></div></div><div class="outline-heading"><strong>Topic outline</strong><span class="outline-range"></span></div><ol class="topic-preview"></ol><button type="button" class="more-topics"></button>';
        card.querySelector('[data-open]').before(overview);
        overview.dataset.page = '0';
        overview.querySelector('.more-topics').addEventListener('click', () => {
            overview.dataset.page = String((Number(overview.dataset.page) + 1) % Math.max(1, Math.ceil(tops.length / 4)));
            renderChOverview(prefix, tops);
        });
        overview.querySelector('.topic-preview').setAttribute('aria-live', 'polite');
    }
    const done = tops.filter(top => doneLess.has(top.id)).length;
    const perc = tops.length ? Math.round(done / tops.length * 100) : 0;
    overview.querySelector('.chapter-ring').style.setProperty('--progress', perc + '%');
    overview.querySelector('.chapter-ring span').textContent = perc + '%';
    overview.querySelector('.chapter-percent').textContent = perc + '% complete';
    const start = Number(overview.dataset.page) * 4;
    const lst = overview.querySelector('.topic-preview');
    lst.replaceChildren();
    lst.start = start + 1;
    tops.slice(start, start + 4).forEach((top, i) => {
        const itm = document.createElement('li');
        const marker = document.createElement('span');
        const finished = doneLess.has(top.id);
        itm.className = finished ? 'topic-done' : '';
        marker.className = 'topic-marker';
        marker.textContent = finished ? '✓' : String(start + i + 1).padStart(2, '0');
        marker.setAttribute('aria-hidden', 'true');
        const title = document.createElement('span');
        title.textContent = top.title;
        itm.append(marker, title);
        itm.setAttribute('aria-label', top.title + (finished ? ', completed' : ', not completed'));
        lst.append(itm);
    });
    overview.querySelector('.outline-range').textContent = `${start + 1}–${Math.min(start + 4, tops.length)} of ${tops.length}`;
    const more = overview.querySelector('.more-topics');
    more.hidden = tops.length <= 4;
    more.textContent = start + 4 >= tops.length ? 'Back to first topics ↑' : 'See more topics →';
}

function updLessBtns() {

    const basIsIntro =
        activeBas === 'home';

    const basLessId =
        'basic-' + activeBas;

    const basIsDone =
        doneLess.has(basLessId);

    const basIdx =
        basIds.indexOf(activeBas);

    const isLastBas =
        basIdx === basIds.length - 1;

    const hasNxtBas =
        basIdx >= 0 &&
        basIdx < basIds.length - 1;

    $('completeBasic').hidden =
        basIsIntro;

    $('completeBasic').disabled =
        basIsIntro || basIsDone;

    $('completeBasic').textContent =
        basIsDone
            ? '✓ Lesson completed'
            : 'Mark lesson complete';

    $('basicLessonStatus').textContent =
        basIsIntro
            ? 'Course introduction'
            : basIsDone
                ? '✓ Completed'
                : 'Not yet completed';

    $('nextBasic').hidden = !(
        hasNxtBas && basIsDone
    );

    const chOneFinished =
        isLastBas && basIsDone;

    $('nextChapterBasic').hidden =
        !chOneFinished;

    $('dashboardBasic').hidden =
        !chOneFinished;

    if (activeFact) {
        const factIsDone =
            doneLess.has(activeFact.id);

        const factIdx = factories.findIndex(unit => unit.id === activeFact.id);

        const isLastFact =
            factIdx === factories.length - 1;

        const hasNxtFact =
            factIdx >= 0 &&
            factIdx < factories.length - 1;

        $('completeFactory').disabled =
            factIsDone;

        $('completeFactory').textContent =
            factIsDone
                ? '✓ Lesson completed'
                : 'Mark lesson complete';

        $('factoryLessonStatus').textContent =
            factIsDone
                ? '✓ Completed'
                : 'Not yet completed';

        $('nextFactory').hidden = !(
            hasNxtFact &&
            factIsDone
        );

        $('dashboardFactory').hidden = !(
            isLastFact &&
            factIsDone
        );
    } else {
        $('nextFactory').hidden = true;
        $('dashboardFactory').hidden = true;
    }

    updDash();
}

// Unlock lessons feature
function unlockBasicLess() {
    document.querySelectorAll('.tab-button')
        .forEach(btn => {
            const id = btn.dataset.topic;
            const idx = basIds.indexOf(id);

            const prevId = basIds[idx - 1];
            const locked = idx > 0 && !doneLess.has('basic-' + prevId);

            btn.disabled = locked;

            btn.title = locked
                ? 'Complete the previous lesson first'
                : '';

            btn.setAttribute(
                'aria-disabled',
                String(locked)
            );
        });
}

// Show the selected lesson
function showFactLess() {
    if (!activeFact) return;

    const nav = $('factoryNav');

    nav.replaceChildren();

    factories.forEach((unit, idx) => {
        const btn =
            document.createElement('button');

        const isDoneLess =
            doneLess.has(unit.id);

        const isLocked =
            idx > 0 &&
            !doneLess.has(
                factories[idx - 1].id
            );

        btn.textContent =
            `${isDoneLess ? '✓ ' : ''}` +
            `${idx + 1}. ${unit.title}`;

        btn.className =
            unit.id === activeFact.id
                ? 'active'
                : '';

        btn.disabled = isLocked;

        btn.title = isLocked
            ? 'Complete the previous lesson first'
            : '';

        btn.onclick = () => {
            if (isLocked) return;

            activeFact = unit;

            showFactLess();

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        };

        nav.append(btn);
    });

    $('factoryTitle').textContent =
        activeFact.title;

    $('factoryDefinition').textContent =
        activeFact.definition;

    $('factoryAnalogy').textContent =
        activeFact.analogy;

    $('factoryCode').textContent =
        activeFact.code;

    try {
        const out = new Function(activeFact.code)();
        const formattedRes = typeof out === 'string'
            ? out
            : (JSON.stringify(out, null, 2) ?? String(out));

        $('factoryOutput').textContent =
            'Output:\n' + formattedRes;
    } catch (oops) {
        $('factoryOutput').textContent =
            'Error: ' + oops.message;
    }

    updLessBtns();
}

// Save lesson progress
async function finishLess(lessId) {
    if (doneLess.has(lessId)) {
        return true;
    }

    try {
        const reply = await fetch('/api/progress/' + encodeURIComponent(lessId), { method: 'PUT' });
        if (!reply.ok) {
            $('portalError').textContent = 'Could not save lesson progress. Try again.';
            return false;
        }

        doneLess.add(lessId);
        $('portalError').textContent = '';

        unlockBasicLess();

        if (!$('chapterTwo').hidden) {
            showFactLess();
        } else {
            updLessBtns();
        }

        return true;
    } catch {
        $('portalError').textContent = 'Could not save lesson progress. Try again.';
        return false;
    }
}

let advancingLess = false;
document.addEventListener('advance-reader-lesson', evt => {
    evt.detail.result = (async () => {
        if (advancingLess) return false;
        const fact = evt.detail.chapter === 2;
        const reader = fact
            ? document.querySelector('#chapterTwo .factory-reader')
            : document.querySelector('#chapterOne .lesson.active .book-reader');
        if (!reader?.querySelector('.reading-fill[data-unlocked="true"]')) return false;
        advancingLess = true;
        try {
            const id = fact ? activeFact.id : 'basic-' + activeBas;
            if (!await finishLess(id)) return false;
            if (!fact) {
                const idx = basIds.indexOf(activeBas);
                if (idx === basIds.length - 1) showAss(1);
                else document.querySelector(`.tab-button[data-topic="${basIds[idx + 1]}"]`)?.click();
                return true;
            }

            const idx = factories.findIndex(unit => unit.id === id);
            if (idx === factories.length - 1) {
                showAss(2);
                return true;
            }

            activeFact = factories[idx + 1];
            showFactLess();
            document.dispatchEvent(new Event('factory-reader-reset'));
            return true;
        } finally { advancingLess = false; }
    })();
});

$('completeBasic').onclick = () => {
    if (activeBas === 'home') {
        return;
    }

    finishLess('basic-' + activeBas);
};

$('completeFactory').onclick = () => {
    if (!activeFact) return;

    finishLess(activeFact.id);
};

$('nextBasic').onclick = () => {
    const curIdx =
        basIds.indexOf(activeBas);

    if (
        curIdx < 0 ||
        curIdx >= basIds.length - 1 ||
        !doneLess.has('basic-' + activeBas)
    ) {
        return;
    }

    const nxtId =
        basIds[curIdx + 1];

    const nxtTab = document.querySelector(
        `.tab-button[data-topic="${nxtId}"]`
    );

    if (nxtTab && !nxtTab.disabled) {
        nxtTab.click();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};

$('nextFactory').onclick = () => {
    if (!activeFact) return;

    const curIdx =
        factories.findIndex(
            unit =>
                unit.id === activeFact.id
        );

    if (
        curIdx < 0 ||
        curIdx >= factories.length - 1 ||
        !doneLess.has(activeFact.id)
    ) {
        return;
    }

    activeFact =
        factories[curIdx + 1];

    showFactLess();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

const chViews = ['chapterOne', 'chapterTwo', 'chapterThree'];

function openCh(ch) {
    if (ch === 2) showFactLess();
    showScr(chViews[ch - 1]);
    if (ch === 3 && !$('chapterThree').hidden) {
        renderPatts();
        $('chapterThree').querySelector('h1').focus({ preventScroll: true });
    }
}

// Show the Singleton and Strategy lessons
function renderPatts(topicIdx = doneLess.has(pattTops[0].id) && !doneLess.has(pattTops[1].id) ? 1 : 0, subIdx = -1) {
    const topic = pattTops[topicIdx];
    const isStrategy = topicIdx === 1;
    const list = isStrategy ? stratChara : sings;
    const listTitle = isStrategy ? '20 Characteristics of the Strategy Pattern' : '20 Singleton implementations and uses';
    const stage = $('patternLessons');
    const cards = [];
    const examples = new Map();
    const cardsPerSubtopic = isStrategy ? 1 : 2;

    function addCard(label, title) {
        const card = document.createElement('article');
        card.className = 'reading-card';
        const eyebrow = document.createElement('span');
        eyebrow.className = 'reading-eyebrow';
        eyebrow.textContent = label;
        const heading = document.createElement('h2');
        heading.textContent = title;
        heading.tabIndex = -1;
        card.append(eyebrow, heading);
        cards.push(card);
        return card;
    }

    function addOverview(title, definition, analogy, label = 'Definition & Real-world analogy') {
        const card = addCard(label, title);
        card.insertAdjacentHTML('beforeend', '<div class="definition"><strong>Definition</strong><p></p></div><div class="analogy"><strong>Real-world analogy</strong><p></p></div>');
        card.querySelector('.definition p').textContent = definition;
        card.querySelector('.analogy p').textContent = analogy;
    }

    function addExample(title, code) {
        const card = addCard('Code example & Output', title);
        card.insertAdjacentHTML('beforeend', '<h3>JavaScript example</h3><pre><code></code></pre><h3>Output</h3><pre class="output"></pre>');
        card.querySelector('code').textContent = code;
        examples.set(card, code);
    }

    addOverview(topic.title, topic.definition, topic.analogy);
    addExample(topic.title, topic.code);

    for (const [idx, [name, definition, analogy, code]] of list.entries()) {
        const title = (idx + 1) + '. ' + name;
        addOverview(title, definition, analogy, listTitle);
        if (code) addExample(title, code);
    }

    if (isStrategy) {
        const wrapUp = addCard('Strategy Pattern', 'Key takeaway');
        wrapUp.insertAdjacentHTML('beforeend', '<p></p><h3>Examples of applications</h3><ul></ul>');
        wrapUp.querySelector('p').textContent = topic.definition;
        const apps = wrapUp.querySelector('ul');
        for (const name of stratApp) {
            const item = document.createElement('li');
            item.textContent = name;
            apps.append(item);
        }
    }

    const topicBtns = [];
    const navBtns = [];
    let selectedBtn;
    const groups = pattTops.map((item, idx) => {
        const group = document.createElement('div');
        group.className = 'pattern-topic';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = (doneLess.has(item.id) ? '✓ ' : '') + item.title;
        if (idx === topicIdx) btn.setAttribute('aria-current', 'page');
        btn.onclick = () => {
            renderPatts(idx);
            stage.querySelector('h2').focus({ preventScroll: true });
        };
        topicBtns.push(btn);
        navBtns.push(btn);
        group.append(btn);

        const links = document.createElement('ol');
        links.className = 'pattern-subtopics';
        const subtopics = idx === 0 ? sings : stratChara;
        subtopics.forEach(([name], pos) => {
            const li = document.createElement('li');
            const link = document.createElement('button');
            link.type = 'button';
            link.textContent = (pos + 1) + '. ' + name;
            link.onclick = () => renderPatts(idx, pos);
            if (idx === topicIdx && pos === subIdx) selectedBtn = link;
            navBtns.push(link);
            li.append(link);
            links.append(li);
        });
        group.append(links);
        return group;
    });
    const nav = $('patternTopics');
    const topicBox = nav.parentElement;
    const navScroll = topicBox.scrollTop;
    nav.replaceChildren(...groups);
    topicBox.scrollTop = navScroll;
    const activeLink = selectedBtn || topicBtns[topicIdx];
    const boxRect = topicBox.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.top < boxRect.top) topicBox.scrollTop += linkRect.top - boxRect.top - 8;
    else if (linkRect.bottom > boxRect.bottom) topicBox.scrollTop += linkRect.bottom - boxRect.bottom + 8;
    stage.replaceChildren(...cards);

    const subCard = subIdx < 0 ? -1 : 2 + subIdx * cardsPerSubtopic;
    let cardIdx = Math.max(0, subCard);
    const prev = $('patternPrev');
    const next = $('patternNext');
    const assessment = $('patternAssessments');
    const notice = $('patternNotice');

    function showPatternCard(focus = false) {
        const last = cardIdx === cards.length - 1;
        const canFinish = !isStrategy || doneLess.has(pattTops[0].id);
        const finished = doneLess.has(topic.id);
        cards.forEach((card, idx) => {
            card.hidden = idx !== cardIdx;
            card.classList.toggle('current', idx === cardIdx);
        });
        const card = cards[cardIdx];
        card.scrollTop = 0;
        if (examples.has(card)) {
            const code = examples.get(card);
            const output = card.querySelector('.output');
            const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
            examples.delete(card);
            Promise.resolve().then(() => new AsyncFunction(code)()).then(result => {
                output.textContent = JSON.stringify(result, null, 2) ?? String(result);
            }).catch(error => {
                output.textContent = error.message;
            });
        }
        if (selectedBtn) {
            if (cardIdx >= subCard && cardIdx < subCard + cardsPerSubtopic) selectedBtn.setAttribute('aria-current', 'location');
            else selectedBtn.removeAttribute('aria-current');
        }
        const lessonsDone = pattTops.filter(item => doneLess.has(item.id)).length;
        $('patternTopicStatus').textContent = lessonsDone === pattTops.length ? '✓ Completed' : lessonsDone + ' of ' + pattTops.length + ' lessons completed';
        $('patternCardBar').style.width = (cardIdx + 1) / cards.length * 100 + '%';
        $('patternCardCount').textContent = 'Card ' + (cardIdx + 1) + ' of ' + cards.length;
        prev.disabled = cardIdx === 0;
        next.hidden = last && finished && isStrategy;
        next.disabled = last && !canFinish;
        next.textContent = last ? (finished ? 'Next lesson →' : 'Finish lesson →') : 'Next card →';
        assessment.hidden = !last || !pattTops.every(item => doneLess.has(item.id));
        notice.textContent = last && !canFinish ? 'Finish the Singleton lesson before marking Strategy complete.' : '';
        if (focus) cards[cardIdx].querySelector('h2').focus({ preventScroll: true });
    }

    prev.onclick = () => {
        cardIdx--;
        showPatternCard(true);
    };
    next.onclick = async () => {
        if (cardIdx < cards.length - 1) {
            cardIdx++;
            showPatternCard(true);
            return;
        }

        next.disabled = true;
        prev.disabled = true;
        navBtns.forEach(btn => { btn.disabled = true; });
        const saved = await finishLess(topic.id);
        if (stage.firstElementChild !== cards[0] || $('chapterThree').hidden) return;
        if (!saved) {
            navBtns.forEach(btn => { btn.disabled = false; });
            showPatternCard();
            return;
        }

        if (!isStrategy) {
            renderPatts(1);
            stage.querySelector('h2').focus({ preventScroll: true });
            return;
        }

        topicBtns[topicIdx].textContent = '✓ ' + topic.title;
        navBtns.forEach(btn => { btn.disabled = false; });
        showPatternCard();
        assessment.focus();
    };

    showPatternCard(subIdx >= 0);
}

const assKey = (ch, mode) => `${ch}/${mode}`;

// Show drill and quiz scores 
function renderAssRows(finished) {
    for (const prefix of ['basic', 'factory', 'patterns']) {
        const container = $(prefix + 'Progress').closest('.chapter-card').querySelector('[data-chapter-assessments]');
        const ch = Number(container.dataset.chapterAssessments);
        const passed = drillPassed(assRes.get(assKey(ch, 'drill')));
        container.replaceChildren(...Object.entries(ass[ch]).map(([mode, quest]) => {
            const title = mode === 'drill' ? 'Drill' : 'Quiz';
            const out = assRes.get(assKey(ch, mode));
            const quizLocked = mode === 'quiz' && !out && !passed;
            const row = document.createElement('div');
            row.className = 'assessment-row';
            const info = document.createElement('div');
            const label = document.createElement('strong');
            label.textContent = title;
            const details = document.createElement('small');
            details.textContent = out
                ? `Score: ${out.score}/${out.total}${mode === 'drill' ? (passed ? ' · Passed' : ' · Retry to pass') : ''}`
                : `${quest.length} questions`;
            if (!finished[ch - 1]) details.textContent += ' · Finish lessons to unlock';
            else if (quizLocked) details.textContent += ` · Pass the drill with ${drillPassPercent}% to unlock`;
            info.append(label, details);
            const btn = document.createElement('button');
            btn.textContent = out ? 'View results' : `Take ${mode}`;
            btn.type = 'button';
            btn.className = 'secondary';
            btn.disabled = !finished[ch - 1] || quizLocked;
            btn.setAttribute('aria-label', out ? `View Chapter ${ch} ${mode} results` : `Take Chapter ${ch} ${mode}`);
            btn.onclick = () => showAss(ch, mode);
            row.append(info, btn);
            return row;
        }));
    }
}

// Open the drill or quiz
function showAss(ch, firstMode = 'drill') {
    const form = $('assessmentForm');
    const drillAndQuizBtns = $('assessmentView').querySelectorAll('[data-assessment-mode]');
    $('assessmentChapter').textContent = `Chapter ${ch}`;
    $('returnToChapter').onclick = () => openCh(ch);

    function updateAssessmentNav(mode) {
        const quizLocked = !assRes.has(assKey(ch, 'quiz')) && !drillPassed(assRes.get(assKey(ch, 'drill')));
        drillAndQuizBtns.forEach(btn => {
            const target = btn.dataset.assessmentMode;
            const active = target === mode;
            btn.disabled = target === 'quiz' && quizLocked;
            btn.textContent = target === 'drill' ? 'Drill' : btn.disabled ? 'Quiz · Locked' : 'Quiz';
            btn.title = btn.disabled ? `Pass the drill with at least ${drillPassPercent}% to unlock the quiz` : '';
            if (active) btn.setAttribute('aria-current', 'page');
            else btn.removeAttribute('aria-current');
            btn.onclick = () => { if (!active && !btn.disabled) showQuest(target); };
        });
    }

    // Set up the question cards
    function showQuest(mode, out = assRes.get(assKey(ch, mode))) {
        if (mode === 'quiz' && !out && !drillPassed(assRes.get(assKey(ch, 'drill')))) {
            showQuest('drill');
            return;
        }
        const title = mode === 'drill' ? 'Drill' : 'Quiz';
        const quest = ass[ch][mode];
        $('assessmentTitle').textContent = `Chapter ${ch} ${title}`;
        updateAssessmentNav(mode);
        const questCards = quest.map(([prompt, ...picks], questIdx) => {
            const field = document.createElement('fieldset');
            field.tabIndex = -1;
            const legend = document.createElement('legend');
            legend.textContent = `${questIdx + 1}. ${prompt}`;
            field.append(legend);
            const offset = (questIdx + ch + Number(mode === 'quiz')) % picks.length;
            const orderedOpts = [...picks.slice(offset), ...picks.slice(0, offset)];
            for (const pick of orderedOpts) {
                const lbl = document.createElement('label');
                const input = document.createElement('input');
                input.type = 'radio';
                input.name = `answer-${questIdx}`;
                input.value = pick;
                lbl.append(input, pick);
                field.append(lbl);
            }
            return field;
        });
        const send = document.createElement('button');
        send.textContent = `Submit ${title}`;
        send.type = 'submit';
        send.className = 'primary';
        const msg = document.createElement('p');
        msg.setAttribute('role', 'status');
        msg.tabIndex = -1;
        const resBox = document.createElement('div');
        resBox.id = 'assessmentResult';
        resBox.hidden = true;
        const pts = document.createElement('p');
        pts.tabIndex = -1;
        const actions = document.createElement('div');
        actions.className = 'course-actions';
        const retryBtn = document.createElement('button');
        retryBtn.textContent = 'Retry Drill';
        retryBtn.type = 'button';
        retryBtn.className = 'secondary';
        retryBtn.onclick = () => showQuest(mode, null);
        const isDrill = mode === 'drill';
        const resultNext = document.createElement('button');
        resultNext.type = 'button';
        resultNext.className = 'primary';
        resultNext.onclick = isDrill ? () => showQuest('quiz') : () => openCh(ch + 1);
        resBox.append(pts, actions);
        const track = document.createElement('div');
        track.className = 'reading-track';
        track.setAttribute('aria-hidden', 'true');
        const fill = document.createElement('div');
        fill.className = 'reading-fill';
        track.append(fill);
        const ctr = document.createElement('p');
        ctr.className = 'reading-meta';
        ctr.setAttribute('aria-live', 'polite');
        const controls = document.createElement('div');
        controls.className = 'reading-controls';
        const backBtn = document.createElement('button');
        backBtn.textContent = '← Previous';
        const nxtBtn = document.createElement('button');
        nxtBtn.textContent = 'Next question →';
        backBtn.type = nxtBtn.type = 'button';
        backBtn.className = 'previous-card';
        nxtBtn.className = 'next-card';
        controls.append(backBtn, nxtBtn, send);
        form.replaceChildren(msg, resBox, ...questCards, track, ctr, controls);
        let questIdx = 0;
        let showingRes = false;
        let saving = false;

        // Update the answer count in the sidebar
        function updProg() {
            const answered = questCards.filter(hasAns).length;
            const prog = $('assessmentProgress');
            prog.max = questCards.length;
            prog.value = answered;
            const cnt = `${answered} of ${questCards.length} answered`;
            const answeredTxt = $('assessmentProgressCount');
            if (answeredTxt.textContent !== cnt) answeredTxt.textContent = cnt;
            $('assessmentProgressCard').textContent = `${showingRes ? 'Reviewing question' : 'Question'} ${questIdx + 1} of ${questCards.length}`;
        }

        form.onchange = updProg;

        function hasAns(field) {
            return field.querySelector('input:checked') !== null;
        }

        // Show one question 
        function showCard(focus = false) {
            questCards.forEach((field, position) => { field.hidden = position !== questIdx; });
            const last = questIdx === questCards.length - 1;
            backBtn.disabled = saving || questIdx === 0;
            nxtBtn.disabled = saving;
            nxtBtn.hidden = last;
            send.hidden = showingRes || !last;
            ctr.textContent = `Question ${questIdx + 1} of ${questCards.length}`;
            fill.style.width = `${(questIdx + 1) / questCards.length * 100}%`;
            updProg();
            if (focus) questCards[questIdx].focus();
        }

        backBtn.onclick = () => {
            msg.textContent = '';
            questIdx--;
            showCard(true);
        };
        nxtBtn.onclick = () => {
            if (!showingRes && !hasAns(questCards[questIdx])) {
                msg.textContent = 'Select an answer to continue.';
                msg.focus();
                return;
            }
            msg.textContent = '';
            questIdx++;
            showCard(true);
        };

        // After quiz score and answer key
        function showRes(saved) {
            const grades = gradAss(quest, saved.answers);
            msg.textContent = '';
            pts.textContent = `Total score: ${saved.score} of ${saved.total} correct`;
            if (isDrill && !drillPassed(saved)) {
                pts.textContent += ` · Score at least ${drillPassPercent}% to unlock the quiz.`;
                actions.replaceChildren(retryBtn);
            } else if (isDrill) {
                pts.textContent += ' · Passed';
                resultNext.textContent = assRes.has(assKey(ch, 'quiz')) ? 'View Quiz Results' : 'Take Quiz';
                actions.replaceChildren(resultNext);
            } else if (ch < 3) {
                resultNext.textContent = 'Next Chapter';
                actions.replaceChildren(resultNext);
            }
            updateAssessmentNav(mode);
            resBox.hidden = false;
            for (const [idx, card] of questCards.entries()) {
                const correctAns = quest[idx][1];
                const picked = saved.answers[idx];
                const correct = grades[idx];
                for (const input of card.querySelectorAll('input')) {
                    input.checked = input.value === picked;
                    input.parentElement.classList.toggle('is-correct', input.value === correctAns);
                    input.parentElement.classList.toggle('is-incorrect', input.checked && !correct);
                }
                card.disabled = true;
                const review = document.createElement('p');
                review.textContent = correct
                    ? `Correct answer: ${correctAns}`
                    : `Your answer: ${picked}. Correct answer: ${correctAns}`;
                review.className = 'answer-review';
                card.append(review);
            }
            showingRes = true;
            questIdx = 0;
            showCard();
        }
        if (out) showRes(out);
        else showCard();
        form.onsubmit = async evt => {
            evt.preventDefault();
            if (send.hidden || send.disabled) return;
            const data = new FormData(form);
            const ans = questCards.map((_, questIdx) => data.get(`answer-${questIdx}`));
            const firstBlank = ans.indexOf(null);
            if (firstBlank !== -1) {
                questIdx = firstBlank;
                showCard();
                msg.textContent = 'Select an answer for each question before submitting.';
                msg.focus();
                return;
            }
            const resAtSend = assRes;
            saving = true;
            send.disabled = true;
            questCards.forEach(field => { field.disabled = true; });
            msg.textContent = 'Saving your answers…';
            showCard();
            try {
                const key = assKey(ch, mode);
                const reply = await fetch('/api/assessments/' + key, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ answers: ans })
                });
                if (reply.status === 404) {
                    msg.textContent = 'The assessment endpoint is unavailable. Restart the backend and retry.';
                    return;
                }
                const saved = await reply.json();
                if (!reply.ok) {
                    msg.textContent = saved.error || 'Could not save your answers. Try again.';
                    return;
                }
                if (resAtSend !== assRes) return;
                resAtSend.set(key, saved);
                updDash();
                if (msg.isConnected && !$('assessmentView').hidden) {
                    saving = false;
                    showRes(saved);
                    pts.focus();
                }
            } catch {
                msg.textContent = 'Could not save your answers. Check your connection and try again.';
            } finally {
                if (!showingRes && msg.isConnected && !$('assessmentView').hidden) {
                    saving = false;
                    send.disabled = false;
                    questCards.forEach(field => { field.disabled = false; });
                    showCard();
                    msg.focus();
                }
            }
        };
        $('assessmentTitle').focus();
        window.scrollTo(0, 0);
    }

    showScr('assessmentView');
    showQuest(firstMode);
}

$('nextChapterBasic').onclick = () => showAss(1);
$('patternAssessments').onclick = () => showAss(3);

function goToDash() {
    updDash();
    showScr('dashboardView');
}

$('dashboardBasic').onclick =
    goToDash;

$('dashboardFactory').onclick =
    goToDash;

document.querySelectorAll('.tab-button')
    .forEach(btn => {
        btn.addEventListener(
            'click',
            evt => {
                if (btn.disabled) {
                    evt.preventDefault();
                    evt.stopImmediatePropagation();
                    return;
                }

                activeBas =
                    btn.dataset.topic;

                updLessBtns();
            },
            true
        );
    });

document.querySelectorAll('[data-open]')
    .forEach(btn => {
        btn.onclick = () => {
            const ch =
                btn.dataset.open;

            if (ch === '1') {
                activeBas = document.querySelector('#chapterOne .lesson.active')?.id || 'home';

                unlockBasicLess();
                updLessBtns();

                showScr('chapterOne');
            } else {
                openCh(Number(ch));
            }
        };
    });

document.getElementById('home').addEventListener('start-basic-lessons', async () => {
    if (!doneLess.has('basic-what-is-js')) await finishLess('basic-what-is-js');
    if (doneLess.has('basic-what-is-js')) {
        document.querySelector('#chapterOne .tab-button[data-topic="variables"]')?.click();
    }
});

document.querySelectorAll('.back-dashboard')
    .forEach(btn => {
        btn.onclick = goToDash;
    });

document.querySelectorAll('.logout')
    .forEach(btn => {
        btn.onclick = async () => {
            try {
                const reply = await fetch('/api/logout', { method: 'POST' });
                if (!reply.ok) {
                    $('portalError').textContent = 'Could not sign out. Try again.';
                    return;
                }

                stu = null;
                doneLess.clear();
                assRes = new Map();
                $('portalError').textContent = '';

                showScr('authView');
            } catch {
                $('portalError').textContent = 'Could not sign out. Try again.';
            }
        };
    });

// Load the student?s saved progress
async function loggedIn(user) {
    const reply = await fetch('/api/progress');
    if (!reply.ok) {
        $('authError').textContent = 'Could not load your lesson progress. Try signing in again.';
        showScr('authView');
        return;
    }
    const prog = await reply.json();

    stu = user;
    renderStu();
    doneLess =
        new Set(prog.completed);
    assRes = new Map(
        (prog.assessmentResults ?? []).map(out => [assKey(out.chapter, out.mode), out])
    );

    unlockBasicLess();
    updDash();

    showScr('dashboardView');
}

function renderStu() {
    const user = stu;
    const av = $('bookProfileAvatar');
    if (av) {
        av.replaceChildren();
        if (user.avatar) {
            const image = document.createElement('img');
            image.src = user.avatar;
            image.alt = '';
            av.append(image);
        } else av.textContent = '✦';
    }
    $('dashboardWelcome').textContent = user.name;
    $('greeting').dataset.studentName = user.name;
    $('greeting').textContent = 'Open your journal and pick up where you left off.';

}

const profDialog = $('profileDialog');
let pendingAv = null;
let pictureVer = 0;
let pictureLoading = false;
function previewAv() {
    $('avatarPreview').hidden = !pendingAv;
    if (pendingAv) $('avatarPreview').src = pendingAv;
    else $('avatarPreview').removeAttribute('src');
}
$('removePicture').addEventListener('click', () => {
    pictureVer++;
    pictureLoading = false;
    pendingAv = null;
    $('profilePicture').value = '';
    previewAv();
});
$('profilePicture').addEventListener('change', async evt => {
    const ver = ++pictureVer;
    pictureLoading = false;
    const file = evt.target.files[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
        $('profileMessage').textContent = 'Choose a JPG, PNG or WebP image up to 5 MB.';
        evt.target.value = '';
        return;
    }
    pictureLoading = true;
    let bitmap;
    try {
        bitmap = await createImageBitmap(file);
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 256;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#eadbc4';ctx.fillRect(0, 0, 256, 256);
        const size = Math.min(bitmap.width, bitmap.height);
        ctx.drawImage(bitmap, (bitmap.width-size)/2, (bitmap.height-size)/2, size, size, 0, 0, 256, 256);
        if (ver !== pictureVer) return;
        pendingAv = canvas.toDataURL('image/jpeg', 0.85);
        previewAv();
        $('profileMessage').textContent = 'Picture ready. Save profile to apply.';
    } catch {
        if (ver === pictureVer) $('profileMessage').textContent = 'Unable to read this image. Please choose another.';
    } finally {
        bitmap?.close();
        if (ver === pictureVer) pictureLoading = false;
    }
});
$('editProfile').addEventListener('click', () => {
    pictureVer++;
    pictureLoading = false;
    pendingAv = stu.avatar || null;
    $('profileForm').reset();
    $('passwordForm').reset();
    $('profileName').value = stu.name;
    previewAv();
    $('profileMessage').textContent = '';
    $('passwordMessage').textContent = '';
    profDialog.showModal();
});
function clearProfPasswords() {
    $('passwordForm').reset();
    for (const input of $('passwordForm').querySelectorAll('input')) input.value = '';
}
$('closeProfile').addEventListener('click', () => profDialog.close());
profDialog.addEventListener('close', clearProfPasswords);

$('profileForm').addEventListener('submit', async evt => {
    evt.preventDefault();
    if (pictureLoading) {
        $('profileMessage').textContent = 'Please wait for your picture to finish loading.';
        return;
    }
    const btn = evt.submitter;
    btn.disabled = true;
    $('profileMessage').textContent = '';
    try {
        const reply = await fetch('/api/profile', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: $('profileName').value, avatar: pendingAv })
        });
        const out = await reply.json();
        if (!reply.ok) {
            $('profileMessage').textContent = out.error || 'Could not save your profile.';
            return;
        }
        stu = out.student;
        renderStu();
        if ($('bookProfileName')) $('bookProfileName').textContent = stu.name;
        $('profileName').value = stu.name;
        $('profileMessage').textContent = 'Profile saved.';
    } catch {
        $('profileMessage').textContent = 'Could not save your profile. Check your connection and try again.';
    } finally { btn.disabled = false; }
});

$('passwordForm').addEventListener('submit', async evt => {
    evt.preventDefault();
    const data = Object.fromEntries(new FormData(evt.target));
    if (data.newPassword !== data.confirmPassword) {
        $('passwordMessage').textContent = 'New passwords do not match.';
        $('confirmPassword').focus();
        return;
    }
    const btn = evt.submitter;
    btn.disabled = true;
    $('passwordMessage').textContent = '';
    try {
        const reply = await fetch('/api/password', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!reply.ok) {
            const out = await reply.json();
            $('passwordMessage').textContent = out.error || 'Could not change your password.';
            return;
        }
        clearProfPasswords();
        $('passwordMessage').textContent = 'Password changed.';
    } catch {
        $('passwordMessage').textContent = 'Could not change your password. Check your connection and try again.';
    } finally { btn.disabled = false; }
});

$('authForm').onsubmit = async evt => {
    evt.preventDefault();

    $('authError').textContent = '';

    try {
        const data = Object.fromEntries(
            new FormData(evt.target)
        );

        const signingIn = $('authForm').dataset.mode === 'signin';
        const reply = await fetch(signingIn ? '/api/login' : '/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const out = await reply.json();
        if (!reply.ok) {
            $('authError').textContent = out.error || (signingIn ? 'Could not sign in.' : 'Could not create your account.');
            return;
        }

        await loggedIn(out.student);
    } catch {
        $('authError').textContent = 'Could not connect to the learning platform. Try again.';
    }
};

(async () => {
    try {
        const reply = await fetch('/api/me');
        const out = reply.ok ? await reply.json() : null;
        if (out?.student) await loggedIn(out.student);
        else showScr('authView');
    } catch {
        showScr('authView');
    }
})();
