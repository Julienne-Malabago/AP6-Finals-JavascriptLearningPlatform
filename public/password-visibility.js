(() => {
    document.querySelectorAll('input[type="password"]').forEach((input, idx) => {
        if (!input.id) input.id = `password-field-${idx}`;
        const wrap = document.createElement('span');
        wrap.className = 'password-field';
        input.before(wrap);
        wrap.append(input);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'password-eye';
        btn.setAttribute('aria-controls', input.id);
        btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="eye-slash" d="m3 3 18 18"/></svg>';
        function render(vis) {
            input.type = vis ? 'text' : 'password';
            btn.setAttribute('aria-label', vis ? 'Hide password' : 'Show password');
            btn.title = vis ? 'Hide password' : 'Show password';
            btn.setAttribute('aria-pressed', String(vis));
            btn.querySelector('.eye-slash').style.display = vis ? '' : 'none';
        }
        btn.addEventListener('click', () => render(input.type === 'password'));
        input.form?.addEventListener('reset', () => render(false));
        render(false);
        wrap.append(btn);
    });
})();
