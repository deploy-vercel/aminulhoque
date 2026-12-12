export type EventItem = {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  status: "upcoming" | "past";
};

export const events: EventItem[] = [
  {
    title: "গণসংযোগ ও মতবিনিময় সভা",
    date: "2026-06-05",
    time: "বিকাল ৪:০০",
    location: "মাধবদী বাজার এলাকা",
    description:
      "পৌর এলাকার ব্যবসায়ী ও সাধারণ নাগরিকদের সঙ্গে সরাসরি মতবিনিময় ও সমস্যা শোনার কর্মসূচি।",
    image: "/images/events/event-1.jpg",
    status: "upcoming",
  },
  {
    title: "তরুণ ভোটারদের সঙ্গে উঠান বৈঠক",
    date: "2026-06-12",
    time: "সন্ধ্যা ৬:০০",
    location: "মাধবদী শহর",
    description:
      "নতুন ও তরুণ ভোটারদের প্রত্যাশা, কর্মসংস্থান ও ক্রীড়া উন্নয়ন নিয়ে খোলামেলা আলোচনা।",
    image: "/images/events/event-2.jpg",
    status: "upcoming",
  },
  {
    title: "মাধবদী উন্নয়ন ফোরামের মতবিনিময় সভা",
    date: "2026-04-15",
    time: "সকাল ১০:০০",
    location: "মাধবদী, নরসিংদী",
    description:
      "জলাবদ্ধতা, যানজট ও নাগরিক সেবা বিষয়ে স্থানীয় প্রতিনিধিদের নিয়ে অনুষ্ঠিত সভা।",
    image: "/images/events/event-3.jpg",
    status: "past",
  },
  {
    title: "শিক্ষার্থী সহায়তা বিতরণ অনুষ্ঠান",
    date: "2026-03-25",
    time: "বিকাল ৩:০০",
    location: "নরসিংদী",
    description: "অসচ্ছল ও মেধাবী শিক্ষার্থীদের মধ্যে শিক্ষা সহায়তা সামগ্রী বিতরণ।",
    image: "/images/events/event-4.jpg",
    status: "past",
  },
];
