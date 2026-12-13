export type GalleryItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

// Replace the files in /public/images/gallery with real photos (keep names, or edit `src` below).
// [caption, width, height] — width/height must match the actual image file.
const entries: [string, number, number][] = [
  ["বিজয় দিবসের শুভেচ্ছা ব্যানার", 1200, 676],
  ["এলাকাবাসীর সঙ্গে উঠান বৈঠক", 1200, 900],
  ["তরুণদের সঙ্গে মতবিনিময়", 1200, 675],
  ["কর্মশালা ও মতবিনিময় সভা", 1200, 900],
  ["রুকন সম্মেলন ২০২৬", 1200, 800],
  ["গ্রামীণ ক্রীড়া প্রতিযোগিতা", 1200, 812],
  ["সবুজ মাধবদী: বৃক্ষরোপণ", 1200, 1598],
  ["ঈদ পুনর্মিলনী সভা", 1200, 900],
  ["মাধবদীবাসীর সঙ্গে ইফতার মাহফিল", 1200, 904],
  ["মাধবদীর তাঁত ও বস্ত্রশিল্প", 1200, 899],
  ["শুভেচ্ছা বিনিময়", 1200, 900],
  ["ঈদের জামাত", 1200, 799],
  ["জনতার মাঝে", 1200, 909],
  ["খেলায় বিজয়ীদের পুরস্কার বিতরণী", 1200, 675],
  ["পথসভায়", 1200, 655],
  ["শিশুদের মাঝে পুরস্কার বিতরণী", 1200, 809],
  ["ছোট শিশুদের মাঝে বই বিতরণ", 1200, 900],
  ["শুভেচ্ছা বিনিময়", 1200, 650],
  ["কর্মী সম্মেলন", 1200, 670],
];

export const gallery: GalleryItem[] = entries.map(([alt, width, height], i) => ({
  src: `/images/gallery/photo-${String(i + 1).padStart(2, "0")}.jpg`,
  alt,
  width,
  height,
}));
