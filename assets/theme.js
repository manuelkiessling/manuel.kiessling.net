(function () {
    const key = 'logbook-theme';
    const palette = document.getElementById('dark-palette');
    const media = { system: palette.media, dark: 'screen', light: 'not all' };

    function readChoice() {
        try {
            const saved = localStorage.getItem(key);
            if (saved === 'light' || saved === 'dark') return saved;
        } catch {
            // Storage can be blocked even when JavaScript is enabled.
        }
        return 'system';
    }

    // Apply the stored choice before the first paint.
    palette.media = media[readChoice()];

    document.addEventListener('DOMContentLoaded', function () {
        const picker = document.getElementById('theme-picker');

        function restore() {
            const mode = readChoice();
            palette.media = media[mode];
            picker.querySelector('input[value="' + mode + '"]').checked = true;
        }

        restore();
        picker.hidden = false;
        picker.addEventListener('change', function (event) {
            const mode = event.target.value;
            palette.media = media[mode];
            try {
                if (mode === 'system') localStorage.removeItem(key);
                else localStorage.setItem(key, mode);
            } catch {
                // Keep the choice on this page even if it cannot be saved.
            }
        });

        window.addEventListener('storage', function (event) {
            if (event.key === key || event.key === null) restore();
        });
        window.addEventListener('pageshow', function (event) {
            if (event.persisted) restore();
        });
    });
})();
