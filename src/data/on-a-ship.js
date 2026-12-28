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
    description: 'Ruth Sabath Rosenthal introduces the foods served aboard the USAT Henry Gibbins in July 1944 and the odd parts they played in World War II.' },
  { slug: 'operation-safe-haven-poem', nav: 'Operation Safe Haven, July 1944 (poem)', pages: [7, 7], ready: true,
    seoTitle: 'Operation Safe Haven, July 1944: A Poem',
    description: 'A poem by Ruth Sabath Rosenthal about the refugees who sailed to America on the USAT Henry Gibbins in July 1944, with the author’s note.' },
  { slug: 'chapter-1-spam', num: 'I', nav: 'Hormel Spiced Ham', pages: [8, 9], ready: true,
    seoTitle: 'Hormel Spiced Ham, the Father of SPAM',
    description: 'How Hormel Spiced Ham became SPAM, and how the canned meat ended up feeding troops and civilians in World War II.' },
  { slug: 'chapter-2-kellogg', num: 'II', nav: 'The Kellogg Story', pages: [10, 35], warning: true,
    seoTitle: 'The Kellogg Story and Operation Cornflakes',
    description: 'The Kellogg brothers and their cereals, the OSS mail plot called Operation Cornflakes, and the warplane and button prizes in boxes of PEP.' },
  { slug: 'chapter-3-military-rations', num: 'III', nav: 'U.S. Military Operational Rations', pages: [36, 37],
    seoTitle: 'U.S. Military Rations in World War II',
    description: 'What American troops were issued to eat during World War II, with photographs of the operational rations.' },
  { slug: 'chapter-4-pbj-sandwich', num: 'IV', nav: 'The PB&J Sandwich', pages: [38, 41],
    seoTitle: 'The PB&J Sandwich and the U.S. Military',
    description: 'Where the peanut butter and jelly sandwich came from, the largest one on record, and its long history with the U.S. military.' },
  { slug: 'chapter-5-bread', num: 'V', nav: 'Bread', pages: [42, 96],
    seoTitle: 'Bread in Wartime, Sliced Bread and Wonder Bread',
    description: 'Bread during wartime, the invention of sliced bread, the Wonder Bread brand, and the patents behind the machines that made it possible.' },
  { slug: 'chapter-6-jelly', num: 'VI', nav: 'Jelly', pages: [97, 101],
    seoTitle: 'Jelly: Grapelade, Johnny Appleseed and Smucker',
    description: 'A short history of jelly and jam, from Welch’s Grapelade to Johnny Appleseed and Jerome Smucker.' },
  { slug: 'chapter-7-peanut-butter', num: 'VII', nav: 'Peanut Butter', pages: [102, 126],
    seoTitle: 'Peanut Butter: A Timeline and Its Patents',
    description: 'Peanut butter from its earliest origins to the hydrogenated jar, told in two timelines with the original U.S. patents.' },
  { slug: 'chapter-8-coca-cola', num: 'VIII', nav: 'Coca-Cola During World War II', pages: [127, 130],
    seoTitle: 'Coca-Cola During World War II',
    description: 'Coca-Cola in World War II, the origins of the drink, and William Painter’s patent for the crown bottle cap.' },
  { slug: 'chapter-9-ice-cream', num: 'IX', nav: 'Ice Cream (and the Ice-Cream Cone)', pages: [131, 156],
    seoTitle: 'Ice Cream in World War II',
    description: 'Ice cream in World War II: the floating ice-cream barge, basic Navy recipes, a timeline, and patents for cones, scoops and freezers.' },
  { slug: 'chapter-10-mms', num: 'X', nav: 'M&M’s and Nestlé’s Smarties', pages: [157, 163],
    seoTitle: 'M&M’s and Nestlé’s Smarties',
    description: 'M&M’s and their competition, Nestlé’s Smarties, with commentary, an article and original trademark documents.' },
  { slug: 'chapter-11-authors-note', num: 'XI', nav: 'The Author’s Note on Her Poem', pages: [164, 164],
    seoTitle: 'The Author’s Note on Her Poem',
    description: 'Ruth Sabath Rosenthal on her poem about the July 1944 voyage to America.' },
  { slug: 'chapter-12-project-safehaven', num: 'XII', nav: 'Project Safehaven and the USAT Henry Gibbins', pages: [165, 166],
    seoTitle: 'Project Safehaven and the USAT Henry Gibbins',
    description: 'The U.S. government’s covert Project Safehaven and the Army transport ship Henry Gibbins.' },
  { slug: 'credits', nav: 'Credits, References and Sources', pages: [167, 198],
    seoTitle: 'Credits, References and Sources',
    description: 'Image credits, references and online sources for every chapter of On a Ship to America, July 1944.' },
  { slug: 'about-the-author', nav: 'About the Author', pages: [199, 199],
    seoTitle: 'About Ruth Sabath Rosenthal',
    description: 'About Ruth Sabath Rosenthal, author of On a Ship to America, July 1944.' },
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
