/* Keep the date inside each letter in sync with its envelope. */
(function () {
    const id = window.location.pathname.split('/').pop().replace(/\.html$/, '');
    const letter = window.openWhenLetters.find(item => item.id === id);
    const header = document.querySelector('.letter-header');
    if (!letter || !header) return;

    const date = document.createElement('time');
    date.className = 'letter-written-date';
    date.dateTime = letter.date;
    date.textContent = window.formatLetterDate(letter.date);
    header.append(date);
    document.title = `${letter.label || 'Open When'} ${letter.title} — A Letter for You`;
})();
