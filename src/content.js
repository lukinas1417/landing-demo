// Everything a client would change lives here. The course below is fictional.
export const VIDEO = {
  // Set to an .mp4 URL or a YouTube embed URL. Empty shows the animated preview.
  src: '',
  // Seconds of the preview before the main button appears under the video.
  ctaAfter: 9,
  sceneSeconds: 4,
  scenes: [
    { cell: 'A1', title: 'It is Friday, 5 pm.', text: 'Your boss asks for the numbers.' },
    { cell: 'B2', title: 'Five files. Three versions.', text: '"final_v2_REAL.xlsx" does not agree with the others.' },
    { cell: 'C3', title: 'One clean table.', text: 'Data goes in once and is checked as it arrives.' },
    { cell: 'D4', title: 'One dashboard.', text: 'The answer updates by itself.' },
    { cell: 'E5', title: 'You can build this.', text: 'Step by step, with your own data.' },
  ],
};

export const PAINS = [
  ['You copy and paste the same report every week.', 'The report refreshes from one source.'],
  ['A single wrong cell breaks the totals.', 'Input rules stop bad data at the door.'],
  ['Only one person understands the file.', 'Anyone on the team can read it.'],
  ['Meetings start with "which number is right?"', 'Meetings start with what to do next.'],
];

export const MODULES = [
  { n: 1, name: 'Clean data', you: 'Turn a messy export into a table you can trust.', time: '1h 20m' },
  { n: 2, name: 'Formulas that last', you: 'Use lookups and conditions without fragile references.', time: '2h 05m' },
  { n: 3, name: 'Summaries', you: 'Answer "how much, where, since when" with pivot tables.', time: '1h 35m' },
  { n: 4, name: 'Dashboard', you: 'Build one screen your team understands at a glance.', time: '2h 10m' },
  { n: 5, name: 'Automation', you: 'Remove the weekly copy and paste.', time: '1h 15m' },
];

export const FIT = {
  yes: ['You use spreadsheets at work and lose hours to rework.', 'You can set aside two or three hours a week.', 'You have a real file you want to fix.'],
  no: ['You want advanced programming or data science.', 'You expect results without practising.'],
};

export const FAQ = [
  ['Do I need experience?', 'No. If you can open a spreadsheet and type in a cell, you can start.'],
  ['Which tool is used?', 'The lessons work in Excel and Google Sheets.'],
  ['How long do I have access?', 'In a real offer, the access period and terms go here, in plain words.'],
  ['What if it is not for me?', 'This sample offer includes a 7-day refund. A real page must state the seller’s actual policy.'],
];
