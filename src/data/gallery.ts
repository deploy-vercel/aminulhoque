export type GalleryItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

// Replace the files in /public/images/gallery with real photos (keep names, or edit `src` below).
// [caption, width, height] — width/height must match the actual image file.
const entries: [string, number, number][] = [
  ["নরসিংদীর সবুজ জনপদ", 1200, 676],
  ["এলাকাবাসীর সঙ্গে উঠান বৈঠক", 1200, 900],
  ["তরুণদের সঙ্গে মতবিনিময়", 1200, 675],
  ["কর্মশালা ও মতবিনিময় সভা", 1200, 900],
  ["শিক্ষার্থীদের সঙ্গে আলাপচারিতা", 1200, 800],
  ["গ্রামীণ ক্রীড়া প্রতিযোগিতা", 1200, 812],
  ["সবুজ মাধবদী: বৃক্ষরোপণ", 1200, 1598],
  ["কমিউনিটি স্বাস্থ্যসেবা", 1200, 900],
  ["পরিচ্ছন্নতা কার্যক্রম", 1200, 904],
  ["মাধবদীর তাঁত ও বস্ত্রশিল্প", 1200, 899],
  ["পহেলা বৈশাখ উদযাপন", 1200, 900],
  ["ঈদের জামাত", 1200, 799],
];

export const gallery: GalleryItem[] = entries.map(([alt, width, height], i) => ({
  src: `/images/gallery/photo-${String(i + 1).padStart(2, "0")}.jpg`,
  alt,
  width,
  height,
}));
