/* The first four letters keep June 11, 2026. Later letters follow one Friday
   per letter, starting June 19. Add new letters at the top with the next Friday;
   the newest one becomes Letter of the Week. */
window.openWhenLetters = [
    { id: 'future-uncertainty', title: 'the Uncertainty of the Future Scares You', date: '2026-12-04', color: 'blue', seal: '\u2665' },
    { id: 'want-lambing', label: 'Open When', title: 'You Want Lambing', date: '2026-11-27', color: 'lavender', seal: '\u2665' },
    { id: 'we-feel-giving-up', title: "We Feel We're Ready to Give Up", date: '2026-11-20', color: 'rose', seal: '♡' },
    { id: 'miss-hugs', title: 'You Miss My Hugs', date: '2026-11-13', color: 'butter', seal: '♡' },
    { id: 'miss-us', title: 'You Miss Us', date: '2026-11-06', color: 'blue', seal: '♡' },
    { id: 'feel-stuck', title: 'You Feel Stuck in Life', date: '2026-10-30', color: 'sage', seal: '♡' },
    { id: 'our-future', title: 'You Think About Our Future', date: '2026-10-23', color: 'lavender', seal: '♡' },
    { id: 'bad-day', title: "You've Had a Bad Day", date: '2026-10-16', color: 'butter', seal: '♡' },
    { id: 'wonder', title: "You Can't See What I See", date: '2026-10-09', color: 'rose', seal: '♡' },
    { id: 'need-hope', title: 'You Need Hope', date: '2026-10-02', color: 'blue', seal: '♡' },
    { id: 'im-busy', title: "You Miss Me and I'm Busy", date: '2026-09-25', color: 'lavender', seal: '♡' },
    { id: 'spend-time', title: "You're Excited to Spend Time", date: '2026-09-18', color: 'butter', seal: '♡' },
    { id: 'feel-insecure', title: 'You Feel Insecure', date: '2026-09-11', color: 'blue', seal: '♡' },
    { id: 'mad-at-me', title: "You're Mad at Me", date: '2026-09-04', color: 'rose', seal: '♡' },
    { id: 'feel-im-tired', title: "You Feel I'm Tired of You", date: '2026-08-28', color: 'sage', seal: '♡' },
    { id: 'need-more-assurance', title: 'You Need More Assurance', date: '2026-08-21', color: 'lavender', seal: '♡' },
    { id: 'feel-unlovable', title: 'You Feel Unlovable', date: '2026-08-14', color: 'rose', seal: '♡' },
    { id: 'left-behind', title: 'You Feel Left Behind', date: '2026-08-07', color: 'blue', seal: '♡' },
    { id: 'sit-in-silence', title: 'You Need Someone to Sit With', date: '2026-07-31', color: 'butter', seal: '♡' },
    { id: 'against-you', title: 'The World Is Against You', date: '2026-07-24', color: 'sage', seal: '♡' },
    { id: 'cant-sleep', title: "You Can't Sleep", date: '2026-07-17', color: 'lavender', seal: '♡' },
    { id: 'need-assurance', title: 'You Need Assurance', date: '2026-07-10', color: 'rose', seal: '♡' },
    { id: 'we-busy', title: 'We Are Busy', date: '2026-07-03', color: 'blue', seal: '♡' },
    { id: 'feel-tired', title: 'You Feel Tired', date: '2026-06-26', color: 'sage', seal: '♡' },
    { id: 'feel-alone', title: 'You Feel Alone', date: '2026-06-19', color: 'butter', seal: '♡' },
    { id: 'miss-you', title: 'You Miss Me', date: '2026-06-11', color: 'rose', seal: '♡' },
    { id: 'doubt-us', title: 'You Doubt Us', date: '2026-06-11', color: 'lavender', seal: '♡' },
    { id: 'we-fight', title: 'We Fight', date: '2026-06-11', color: 'blue', seal: '♡' },
    { id: 'feel-sad', title: "You're Sad", date: '2026-06-11', color: 'sage', seal: '♡' }
];

// Parse calendar dates locally so the date never shifts with the reader's timezone.
window.formatLetterDate = function (date, options = {}) {
    const [year, month, day] = date.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric', ...options
    });
};
