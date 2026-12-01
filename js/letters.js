/* The letter collection is separate from the timeline and its reveal effects. */
(function () {
    const archive = document.getElementById('letterMonths');
    const featured = document.getElementById('featuredLetter');
    if (!archive || !featured) return;

    const letters = [...window.openWhenLetters].sort((a, b) => b.date.localeCompare(a.date));

    function makeEnvelope(letter, isFeatured = false) {
        const link = document.createElement('a');
        link.href = `letters/${letter.id}.html`;
        link.className = `envelope-link envelope-${letter.color}${isFeatured ? ' envelope-featured' : ''}`;

        const envelope = document.createElement('span');
        envelope.className = 'envelope';

        const folds = document.createElement('span');
        folds.className = 'envelope-folds';
        folds.setAttribute('aria-hidden', 'true');

        const seal = document.createElement('span');
        seal.className = 'envelope-seal';
        seal.setAttribute('aria-hidden', 'true');
        seal.textContent = letter.seal;

        const address = document.createElement('span');
        address.className = 'envelope-address';

        const label = document.createElement('span');
        label.className = 'envelope-label';
        label.textContent = letter.label || 'Open when';

        const title = document.createElement('span');
        title.className = 'envelope-title';
        title.textContent = letter.title;

        const date = document.createElement('time');
        date.className = 'envelope-date';
        date.dateTime = letter.date;
        date.textContent = window.formatLetterDate(letter.date);

        address.append(label, title);
        envelope.append(folds, seal, address);
        if (isFeatured) {
            const postmark = document.createElement('span');
            postmark.className = 'envelope-postmark';
            postmark.setAttribute('aria-hidden', 'true');
            postmark.textContent = 'NEW\nMAIL';
            envelope.append(postmark);
            link.setAttribute('aria-describedby', 'weeklyArrival');
        }
        link.append(envelope, date);
        return link;
    }

    featured.append(makeEnvelope(letters[0], true));
    document.getElementById('letterCount').textContent = `${letters.length} letters`;

    const months = new Map();
    letters.forEach(letter => {
        const month = letter.date.slice(0, 7);
        if (!months.has(month)) months.set(month, []);
        months.get(month).push(letter);
    });

    const filter = document.getElementById('letterMonthFilter');
    months.forEach((monthLetters, month) => {
        const section = document.createElement('section');
        section.className = 'letter-month';
        section.dataset.month = month;
        section.setAttribute('aria-labelledby', `month-${month}`);

        const heading = document.createElement('h4');
        heading.id = `month-${month}`;
        heading.className = 'letter-month-heading';

        const name = document.createElement('span');
        const monthName = window.formatLetterDate(`${month}-01`, { day: undefined, year: undefined });
        name.textContent = monthName;

        const meta = document.createElement('span');
        meta.className = 'letter-month-meta';
        meta.textContent = `${month.slice(0, 4)} · ${monthLetters.length} ${monthLetters.length === 1 ? 'letter' : 'letters'}`;
        heading.append(name, meta);

        const grid = document.createElement('div');
        grid.className = 'month-envelopes';
        monthLetters.forEach(letter => grid.append(makeEnvelope(letter)));
        section.append(heading, grid);
        archive.append(section);

        const option = document.createElement('option');
        option.value = month;
        option.textContent = `${monthName} ${month.slice(0, 4)}`;
        filter.append(option);
    });

    filter.addEventListener('change', () => {
        archive.querySelectorAll('.letter-month').forEach(section => {
            section.hidden = filter.value !== 'all' && section.dataset.month !== filter.value;
        });
        const selection = filter.options[filter.selectedIndex].textContent;
        const count = filter.value === 'all' ? letters.length : months.get(filter.value).length;
        document.getElementById('letterFilterStatus').textContent = `${selection}: ${count} letters`;
    });
})();
