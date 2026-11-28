// Keep form switching available independently of the course module and API.
(() => {
    const form = document.getElementById('authForm');
    const toggle = document.getElementById('authToggle');
    const nameRow = document.getElementById('nameRow');
    const pass = form.elements.namedItem('password');

    function render(signingIn) {
        form.dataset.mode = signingIn ? 'signin' : 'register';
        nameRow.hidden = signingIn;
        nameRow.querySelector('input').disabled = signingIn;
        pass.autocomplete = signingIn ? 'current-password' : 'new-password';
        document.getElementById('authSubmit').textContent =
            signingIn ? 'Sign in' : 'Create account';
        toggle.textContent = signingIn
            ? 'Need an account? Register'
            : 'Already have an account? Sign in';
        document.getElementById('authError').textContent = '';
    }

    toggle.addEventListener('click', () => render(form.dataset.mode !== 'signin'));
    render(true);
})();
