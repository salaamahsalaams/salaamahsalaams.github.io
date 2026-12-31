// MAY’S HOUSE — edit this file to change what’s on the page.
// Keep the quotes and commas. Leave a link empty ("") to hide the item.
// A direct link starts with https://. Local PDFs use library/ followed by the filename.

const channels = {
  instagram: "https://www.instagram.com/marriagewithmay/",
  youtube: "https://www.youtube.com/@learningislamwithmay",
};

// Copy a line inside the brackets to add an item, then fill in both fields.
// Check each address on your phone before adding it. Leave drafts blank.
const videos = [
  // { title: "", url: "" },
];
const freeGuides = [
  { title: "25 Names of Allah · Part 1 (PDF)", url: "https://withmay.pages.dev/25/library" },
  // { title: "", url: "library/" },
];
const products = [
  // { title: "", url: "" },
];

// Copy a whole room from { to }, to add another one. Give it a unique id.
// Choose "rose" or "lantern" as the door. The picture is shown inside.
// The Library and Shop appear automatically with their first working item.
const rooms = [
  {
    id: "bride", title: "The Bride’s Room", door: "rose",
    hint: "Marriage, intimacy and your rights",
    picture: "bride", alt: "A folded veil and a henna bowl beside two cups of tea on a dressing table.",
    text: "Getting married, newly married or hoping to be? Let’s talk about intimacy, our rights as Muslim women and how to tell family traditions from what Islam teaches.",
    links: [{ title: "Visit my Instagram", url: channels.instagram }],
  },
  {
    id: "sitting", title: "The Sitting Room", door: "lantern",
    hint: "The 99 Names, prayer guides and more",
    picture: "sitting", alt: "Floor cushions around a low table with a steaming kettle and a vintage television.",
    text: "How do I pray Witr? How can I remember the 99 Names of Allah? Sometimes I go looking for an answer and come back with a whole animation.",
    links: [{ title: "Watch on YouTube", url: channels.youtube }, ...videos],
  },
  {
    id: "library", title: "The Library", door: "rose", hint: "Free guides and PDFs",
    picture: "library", alt: "A ladder against a bookshelf, a reading lamp and loose pages.",
    text: "Something to keep, print or come back to.", links: freeGuides,
  },
  {
    id: "shop", title: "The Shop", door: "lantern", hint: "Products you can buy",
    text: "Things I’ve made for you.", links: products,
  },
  // This quiet little door is only a drawing. Remove this line to retire it.
  { id: "building", title: "Still being built.", building: true },
];

// The Name is plain text until you add its own YouTube link.
const reflections = [
  { question: "Who decides your worth?", name: "Dhul-Jalali wal-Ikram", url: "" },
  { question: "Who really holds your yes?", name: "Malik-ul-Mulk", url: "" },
  { question: "Is He really that harsh?", name: "Ar-Ra'uf", url: "" },
  { question: "Can He still wipe this one?", name: "Al-'Afuww", url: "" },
  { question: "Did they get away with it?", name: "Al-Muntaqim", url: "" },
];
