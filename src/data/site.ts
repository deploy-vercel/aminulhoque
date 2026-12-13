export const site = {
  name: "মুহা. আমিনুল হক (আমিন)",
  shortName: "আমিনুল হক আমিন",
  title: "মুহা. আমিনুল হক (আমিন) | মাধবদী পৌরসভা মেয়র প্রার্থী",
  description:
    "আসন্ন মাধবদী পৌরসভা নির্বাচনে মেয়র প্রার্থী মুহা. আমিনুল হক (আমিন)-এর অফিসিয়াল ওয়েবসাইট। পরিচিতি, লক্ষ্য ও উদ্দেশ্য, সংবাদ, কর্মসূচি ও যোগাযোগ।",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  candidacy: "আসন্ন মাধবদী পৌরসভা নির্বাচনে মেয়র প্রার্থী",
  tagline: "সৎ ও যোগ্য নেতৃত্বে স্বপ্নের মাধবদী",
  role: "রাজনৈতিক নেতা | সমাজসেবক",
  area: "মাধবদী পৌরসভা, নরসিংদী",
  contact: {
    address: "মাধবদী পৌর এলাকা, মাধবদী, নরসিংদী",
    phone: "+৮৮০ ১৯৩৩-১৭৭৯১১",
    phoneHref: "tel:+8801933177911",
    email: "info@aminulhoque.com",
    hours: "প্রতিদিন সকাল ৯টা – রাত ৮টা",
  },
  developer: {
    name: "Sazzad Hossain",
    url: "https://sazzadadib.vercel.app",
  },
  whatsapp: {
    number: "+৮৮০ ১৯৩৩-১৭৭৯১১",
    url: "https://wa.me/8801933177911",
  },
  facebook: {
    handle: "aminul.hoque.71412",
    url: "https://www.facebook.com/aminul.hoque.71412",
  },
};

export const profileLines = [
  "বি.এস.এস (অনার্স) অর্থনীতি (জা.বি.), কামিল (মাস্টার্স) ফার্স্ট ক্লাস।",
  "সাবেক সফল ক্রীড়া বিষয়ক সম্পাদক, ছাত্র সংসদ, নরসিংদী সরকারি কলেজ।",
  "সাবেক চেয়ারম্যান, নরসিংদী ছাত্র কল্যাণ ফাউন্ডেশন।",
  "সভাপতি, মাধবদী উন্নয়ন ফোরাম।",
  "আমীর, মাধবদী শহর শাখা, বাংলাদেশ জামায়াতে ইসলামী।",
];

export const navItems = [
  { label: "হোম", href: "/" },
  { label: "পরিচিতি", href: "/about" },
  { label: "লক্ষ্য ও উদ্দেশ্য", href: "/vision" },
  { label: "সংবাদ", href: "/news" },
  { label: "ইভেন্ট", href: "/events" },
  { label: "প্রকল্প", href: "/projects" },
  { label: "ফটো গ্যালারি", href: "/gallery" },
  { label: "যোগাযোগ", href: "/contact" },
];

export const footerGroups = [
  {
    title: "পেজ সমূহ",
    links: [
      { label: "হোম", href: "/" },
      { label: "পরিচিতি", href: "/about" },
      { label: "লক্ষ্য ও উদ্দেশ্য", href: "/vision" },
      { label: "যোগাযোগ", href: "/contact" },
    ],
  },
  {
    title: "কার্যক্রম",
    links: [
      { label: "সংবাদ", href: "/news" },
      { label: "ইভেন্ট ও কার্যক্রম", href: "/events" },
      { label: "উন্নয়ন প্রকল্প", href: "/projects" },
      { label: "ফটো গ্যালারি", href: "/gallery" },
    ],
  },
  {
    title: "জনসেবা",
    links: [
      { label: "অভিযোগ জানান", href: "/complaints" },
      { label: "উঠান বৈঠকের আবেদন", href: "/meetings" },
      { label: "জনমত জরিপ", href: "/survey" },
    ],
  },
];
