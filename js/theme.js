/* Apply the saved theme before styles load, then add one switch on every page. */
(function () {
    const storageKey = 'our-journey-theme';
    const root = document.documentElement;
    let theme = 'dark';
    let button;
    let label;

    function readTheme() {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved === 'light' || saved === 'dark') theme = saved;
        } catch (_) {
            // Switching still works when browser storage is unavailable.
        }
        return theme;
    }

    function applyTheme(nextTheme) {
        theme = nextTheme;
        root.dataset.theme = theme;
        if (!button) return;
        const isLight = theme === 'light';
        button.setAttribute('aria-checked', String(isLight));
        button.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
        label.textContent = isLight ? 'Light' : 'Dark';
    }

    applyTheme(readTheme());

    function addSwitch() {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-switch';
        button.setAttribute('role', 'switch');
        button.setAttribute('aria-label', 'Light mode');

        label = document.createElement('span');
        label.className = 'theme-switch-label';
        const track = document.createElement('span');
        track.className = 'theme-switch-track';
        track.setAttribute('aria-hidden', 'true');
        track.innerHTML = '<span class="theme-switch-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg></span>';
        button.append(label, track);
        button.addEventListener('click', () => {
            applyTheme(theme === 'dark' ? 'light' : 'dark');
            try {
                localStorage.setItem(storageKey, theme);
            } catch (_) {
                // The current page does not depend on storage succeeding.
            }
        });
        const lettersHeading = document.querySelector('.letters-heading');
        if (lettersHeading) {
            button.classList.add('theme-switch--section');
            lettersHeading.append(button);
        } else {
            document.body.append(button);
        }
        applyTheme(theme);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addSwitch, { once: true });
    } else {
        addSwitch();
    }

    // Refresh restored pages and keep open tabs in sync with the same choice.
    window.addEventListener('pageshow', () => applyTheme(readTheme()));
    window.addEventListener('storage', event => {
        if (event.key === storageKey) applyTheme(event.newValue === 'light' ? 'light' : 'dark');
    });
})();
