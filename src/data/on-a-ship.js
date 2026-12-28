// src/data/on-a-ship.js
export const BOOK = {
  title: 'On a Ship to America, July 1944',
  author: 'Ruth Sabath Rosenthal',
  isbn: '979-8-9892833-7-8',
  base: '/on-a-ship-new/',   // change to '/on-a-ship-to-america/' at launch
  noindex: true,             // change to false at launch
};

// pages = the printed pages whose markers sit on that URL
export const CHAPTERS = [
  { slug: 'introduction', nav: 'Preface and Introduction', pages: [5, 6], ready: true,
    seoTitle: 'Preface and Introduction',
    description: 'Ruth Sabath Rosenthal introduces the foods served aboard the USAT Henry Gibbins in July 1944 and the odd parts they played in World War II.',
    tocRows: [
      { page: '5', title: 'Preface (with Disclaimer)', hash: 'preface' },
      { page: '6', title: 'Introduction', hash: 'introduction' },
    ] },
  { slug: 'operation-safe-haven-poem', nav: 'Operation Safe Haven, July 1944 (poem)', pages: [7, 7], ready: true,
    seoTitle: 'Operation Safe Haven, July 1944: A Poem',
    description: 'A poem by Ruth Sabath Rosenthal about the refugees who sailed to America on the USAT Henry Gibbins in July 1944, with the author’s note.',
    tocRows: [
      { page: '7', title: '“Operation Safe Haven, July 1944” by Ruth Sabath Rosenthal', note: '(a Poem)' },
    ] },
  { slug: 'chapter-1-spam', num: 'I', nav: 'Hormel Spiced Ham', pages: [8, 9], ready: true,
    seoTitle: 'Hormel Spiced Ham, the Father of SPAM',
    description: 'How Hormel Spiced Ham became SPAM, and how the canned meat ended up feeding troops and civilians in World War II.',
    tocTitle: 'Hormel Spiced Ham',
    tocMeta: '(Commentary and Images)',
    tocItems: [
      { page: '8–9', title: 'About Hormel Spiced Ham the, Father of Spam', hash: 'hormel-spiced-ham' },
    ] },
  { slug: 'chapter-2-kellogg', num: 'II', nav: 'The Kellogg Story', pages: [10, 35], warning: true,
    seoTitle: 'The Kellogg Story and Operation Cornflakes',
    description: 'The Kellogg brothers and their cereals, the OSS mail plot called Operation Cornflakes, and the warplane and button prizes in boxes of PEP.',
    tocTitle: 'The Kellogg Story',
    tocMeta: '(Commentary, Lists, Articles, and Images)',
    tocItems: [
      { page: '10–11', title: 'How Kellogg’s Cereals Came to Be' },
      { page: '12', title: 'The Evolution of the Kellogg Brothers’ Company Name' },
      {
        page: '13–15',
        title: 'Kellogg’s Cereals – Created to Promote Vegetarianism, Celibacy, and Discourage Masturbation',
        warning: 'Content warning: contains what may be considered disturbing information and graphic imagery relating to controversial Victorian-era and early-1900s medical practices (pp. 13–15).',
      },
      { page: '16–24', title: '‘Operation Cornflakes’ (The OSS Covert Effort Targeting Nazi Germany Mail)' },
      { page: '25–35', title: 'Pertaining to ‘Kellogg’s PEP Whole Wheat Flakes Cereal Free Give-Aways’ shown as (A) – (F) each, either a World War II Model Warplane Cut-out or Trading Card or Button-Pin' },
    ] },
  { slug: 'chapter-3-military-rations', num: 'III', nav: 'U.S. Military Operational Rations', pages: [36, 37],
    seoTitle: 'U.S. Military Rations in World War II',
    description: 'What American troops were issued to eat during World War II, with photographs of the operational rations.',
    tocTitle: 'U.S. Military Operational Rations During World War II',
    tocMeta: '(Commentary and Images)',
    tocPage: '36–37' },
  { slug: 'chapter-4-pbj-sandwich', num: 'IV', nav: 'The PB&J Sandwich', pages: [38, 41],
    seoTitle: 'The PB&J Sandwich and the U.S. Military',
    description: 'Where the peanut butter and jelly sandwich came from, the largest one on record, and its long history with the U.S. military.',
    tocTitle: 'Peanut Butter / Jelly / Bread (the 3 Components of the PB&J Sandwich)',
    tocMeta: '(Commentary, Timeline, an Article, and Images)',
    tocItems: [
      { page: '38–39', title: 'About the Specialty Food Item – (generic) Sandwich; A Few Tidbits of the PB&J Sandwich: Dr. Ellen Goodwell Smith and Julia Davis; and The Worlds Largest PB&J Sandwich on Record' },
      { page: '40', title: 'The PB&J Sandwich — Its Three Components: Bread / Jelly / Peanut Butter' },
      { page: '41', title: 'A December 6, 2022, Article by the U.S. Department of Defense Commissary Agency, Titled “Minute of History: the PB&J and U.S. Military”' },
    ] },
  { slug: 'chapter-5-bread', num: 'V', nav: 'Bread', pages: [42, 96],
    seoTitle: 'Bread in Wartime, Sliced Bread and Wonder Bread',
    description: 'Bread during wartime, the invention of sliced bread, the Wonder Bread brand, and the patents behind the machines that made it possible.',
    tocTitle: 'Bread',
    tocMeta: '(Commentary, Timelines, an Article, a Chart, and Images)',
    tocItems: [
      { page: '42–47', title: 'Introduction' },
      { page: '47–50', title: 'Bread During Wartime' },
      { page: '50–51', title: 'Bread (Loaves/Un-Sliced) Timeline' },
      { page: '52–56', title: 'Bread (Pre-Sliced/Packaged) Introduction and Timeline' },
      { page: '57', title: 'The Acquisition of the ‘Wonder Bread’ Brand' },
      { page: '58–96', title: 'U.S. Patents Granted to Specific Inventors of Machinery/Equipment/Apparatus Relating to the Processing of Bread Loaves for Commercial Distribution' },
    ] },
  { slug: 'chapter-6-jelly', num: 'VI', nav: 'Jelly', pages: [97, 101],
    seoTitle: 'Jelly: Grapelade, Johnny Appleseed and Smucker',
    description: 'A short history of jelly and jam, from Welch’s Grapelade to Johnny Appleseed and Jerome Smucker.',
    tocTitle: 'Jelly',
    tocMeta: '(Commentary, Timeline, and Images)',
    tocItems: [
      { page: '97–99', title: 'Introduction; Timeline' },
      { page: '99–100', title: 'Welch’s Grapelade Jam' },
      { page: '100–101', title: 'John Chapman (a.k.a. Johnny Appleseed)' },
      { page: '102', title: 'Jerome Monroe Smucker (The J. M. Smucker Co.)' },
    ] },
  { slug: 'chapter-7-peanut-butter', num: 'VII', nav: 'Peanut Butter', pages: [102, 126],
    seoTitle: 'Peanut Butter: A Timeline and Its Patents',
    description: 'Peanut butter from its earliest origins to the hydrogenated jar, told in two timelines with the original U.S. patents.',
    tocTitle: 'Peanut Butter',
    tocMeta: '(Commentary, Timeline, and Images)',
    tocItems: [
      { page: '102–103', title: 'Introduction' },
      { page: '104–107', titleHtml: 'The Peanut Butter (Timeline) for a <u>Non</u>-Hydrogenated Product' },
      { page: '108–112', titleHtml: 'The Peanut Butter (Timeline) for a <u>Hydrogenated</u> Product' },
      { page: '113–126', title: 'U.S. patents granted to the individuals who invented ‘Peanut Butter-Making Machinery,’ specifically, Edson, Kellogg, Lambert, Straub, Stockton, and Rosefield.' },
    ] },
  { slug: 'chapter-8-coca-cola', num: 'VIII', nav: 'Coca-Cola During World War II', pages: [127, 130],
    seoTitle: 'Coca-Cola During World War II',
    description: 'Coca-Cola in World War II, the origins of the drink, and William Painter’s patent for the crown bottle cap.',
    tocTitle: 'Coca-Cola During World War II / The Origins of Coca-Cola / William Painter’s Patent for the Crown Bottle Cap',
    tocMeta: '(Commentary, Timeline, and Images)',
    tocPage: '127–130' },
  { slug: 'chapter-9-ice-cream', num: 'IX', nav: 'Ice Cream (and the Ice-Cream Cone)', pages: [131, 156],
    seoTitle: 'Ice Cream in World War II',
    description: 'Ice cream in World War II: the floating ice-cream barge, basic Navy recipes, a timeline, and patents for cones, scoops and freezers.',
    tocTitle: 'Ice Cream (and the Ice-Cream Cone)',
    tocMeta: '(Commentary, Articles, Timelines & Images)',
    tocItems: [
      { page: '131–134', title: 'The Scoop on Ice Cream During World War II' },
      { page: '135–139', title: 'Ice Cream, Churned Out Aboard a U. S. Army Barge Converted by the Navy into a Floating ‘Ice- Cream Ship of Dreams’ During World War II' },
      { page: '140–143', title: 'Basic Navy Recipes for Making Ice Cream on Their Floating Ice-Cream Barges' },
      { page: '144–147', title: 'An Historical Overview of Ice Cream; a Detailed Timeline' },
      { page: '148–156', title: 'U.S. Patents Issued for ‘Ice-Cream-Cone Molds’/ ‘Scoops’/ ‘Freezing’ Equipment and Apparatus' },
    ] },
  { slug: 'chapter-10-mms', num: 'X', nav: 'M&M’s and Nestlé’s Smarties', pages: [157, 163],
    seoTitle: 'M&M’s and Nestlé’s Smarties',
    description: 'M&M’s and their competition, Nestlé’s Smarties, with commentary, an article and original trademark documents.',
    tocTitle: 'M&M’s and Their Competition, Nestlé’s Smarties',
    tocMeta: '(Commentary, an Article, and Images)',
    tocPage: '157–163' },
  { slug: 'chapter-11-authors-note', num: 'XI', nav: 'The Author’s Note on Her Poem', pages: [164, 164],
    seoTitle: 'The Author’s Note on Her Poem',
    description: 'Ruth Sabath Rosenthal on her poem about the July 1944 voyage to America.',
    tocTitleHtml: 'The Author’s Note on Her Poem <em>“On a Ship to America, July 1944”</em>',
    tocMeta: '(Commentary and Images)',
    tocPage: '164' },
  { slug: 'chapter-12-project-safehaven', num: 'XII', nav: 'Project Safehaven and the USAT Henry Gibbins', pages: [165, 166],
    seoTitle: 'Project Safehaven and the USAT Henry Gibbins',
    description: 'The U.S. government’s covert Project Safehaven and the Army transport ship Henry Gibbins.',
    tocTitleHtml: 'U.S. Government’s Covert Operation ‘Project Safehaven’ <em>and</em> The U.S. Army Transport Ship ‘USAT Henry Gibbins’',
    tocMeta: '(Commentary and Images)',
    tocPage: '165–166' },
  { slug: 'credits', nav: 'Credits, References and Sources', pages: [167, 198],
    seoTitle: 'Credits, References and Sources',
    description: 'Image credits, references and online sources for every chapter of On a Ship to America, July 1944.',
    tocHeading: 'Credits, References, and Sources',
    tocMeta: '(Note: Since the research was carried out online from 2023 thru 2026, some URL links to websites re the credits’ sources (as listed at the end of the book) may no longer be active.)',
    tocMetaItalic: true,
    tocPage: '167–198' },
  { slug: 'about-the-author', nav: 'About the Author', pages: [199, 199],
    seoTitle: 'About Ruth Sabath Rosenthal',
    description: 'About Ruth Sabath Rosenthal, author of On a Ship to America, July 1944.',
    tocRows: [
      { page: '199', title: 'About the Author/Poet', backmatter: true },
    ] },
];

export const chapterUrl = (slug) => `${BOOK.base}${slug}/`;

// "see page 120" becomes <a href={pageHref(120)}>
export function pageHref(n) {
  const c = CHAPTERS.find((c) => n >= c.pages[0] && n <= c.pages[1]);
  if (!c) throw new Error(`No chapter holds page ${n}`);
  return `${chapterUrl(c.slug)}#p-${n}`;
}

export function neighbors(slug) {
  const i = CHAPTERS.findIndex((c) => c.slug === slug);
  if (i < 0) throw new Error(`Unknown chapter: ${slug}`);
  return { chapter: CHAPTERS[i], prev: CHAPTERS[i - 1], next: CHAPTERS[i + 1] };
}
