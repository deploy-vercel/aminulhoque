// slot id -> [output path, download width, search queries (tried in order), orientation]
export const slots = {
  hero: ["hero/hero-bg.jpg", 1920, ["Narsingdi town", "Madhabdi", "Narsingdi", "Bangladesh town street"], "landscape"],

  "news-1": ["news/news-1.jpg", 1200, ["Narsingdi", "Madhabdi Narsingdi", "Bangladesh town people street"], "landscape"],
  "news-2": ["news/news-2.jpg", 1200, ["Bangladesh boys football", "football Bangladesh village", "Bangladesh children playing football"], "landscape"],
  "news-3": ["news/news-3.jpg", 1200, ["Bangladeshi village meeting", "Bangladesh villagers meeting", "Bangladesh group discussion women", "Bangladesh community meeting"], "landscape"],
  "news-4": ["news/news-4.jpg", 1200, ["Bangladesh school students classroom", "Bangladeshi students", "Bangladesh school children"], "landscape"],
  "news-5": ["news/news-5.jpg", 1200, ["tree plantation Bangladesh", "planting tree Bangladesh", "Bangladesh green trees road"], "landscape"],
  "news-6": ["news/news-6.jpg", 1200, ["Bangladesh computer training", "Bangladesh computer lab students", "Dhaka office people computer"], "landscape"],

  "event-1": ["events/event-1.jpg", 1200, ["Narsingdi market", "Bangladesh bazaar crowd", "Bangladesh market people"], "landscape"],
  "event-2": ["events/event-2.jpg", 1200, ["Bangladesh youth group", "Bangladeshi young people", "Bangladesh university students"], "landscape"],
  "event-3": ["events/event-3.jpg", 1200, ["seminar Bangladesh", "Bangladesh conference hall", "Bangladesh workshop participants"], "landscape"],
  "event-4": ["events/event-4.jpg", 1200, ["Bangladesh students books distribution", "Bangladesh school books children", "Bangladesh students reading"], "landscape"],

  "project-1": ["projects/project-1.jpg", 1200, ["rickshaw flooded Dhaka", "Dhaka monsoon rain street", "Dhaka rain rickshaw", "Bangladesh flood rickshaw", "canal Dhaka", "Bangladesh drainage canal"], "landscape"],
  "project-2": ["projects/project-2.jpg", 1200, ["Dhaka Sylhet highway", "road Narsingdi", "Bangladesh highway road"], "landscape"],
  "project-3": ["projects/project-3.jpg", 1200, ["primary school Bangladesh students", "Bangladesh classroom students", "Bangladesh school building"], "landscape"],
  "project-4": ["projects/project-4.jpg", 1200, ["cricket Bangladesh children", "Bangladesh playground", "Bangladesh football field"], "landscape"],
  "project-5": ["projects/project-5.jpg", 1200, ["waste collection Bangladesh", "Bangladesh garbage van", "Bangladesh cleaning street"], "landscape"],
  "project-6": ["projects/project-6.jpg", 1200, ["Bangladesh health camp", "Bangladesh community clinic", "Bangladesh hospital patients"], "landscape"],

  "photo-01": ["gallery/photo-01.jpg", 1200, ["Madhabdi", "Narsingdi", "Narsingdi district"], "any"],
  "photo-02": ["gallery/photo-02.jpg", 1200, ["Bangladesh village people gathering", "Bangladesh courtyard meeting", "Bangladesh villagers"], "any"],
  "photo-03": ["gallery/photo-03.jpg", 1200, ["Bangladeshi university students campus", "Bangladesh students group", "Dhaka University students"], "any"],
  "photo-04": ["gallery/photo-04.jpg", 1200, ["Bangladeshi village meeting", "Workshop and meeting in Bangladeshi village", "Bangladesh women meeting village", "Bangladesh training"], "any"],
  "photo-05": ["gallery/photo-05.jpg", 1200, ["Bangladesh students school uniform", "Bangladeshi school girls", "Bangladesh school"], "any"],
  "photo-06": ["gallery/photo-06.jpg", 1200, ["children playing football Bangladesh village", "football field Bangladesh boys", "Bangladesh village cricket"], "any"],
  "photo-07": ["gallery/photo-07.jpg", 1200, ["tree planting Bangladesh", "Bangladesh sapling", "Bangladesh greenery"], "any"],
  "photo-08": ["gallery/photo-08.jpg", 1200, ["Bangladesh community clinic", "Upazila Health Complex", "Bangladesh health worker village", "Bangladesh vaccination children"], "any"],
  "photo-09": ["gallery/photo-09.jpg", 1200, ["Dhaka waste collection rickshaw", "Trash collection Bangladesh", "Bangladesh cleaner broom street", "Bangladesh garbage"], "any"],
  "photo-10": ["gallery/photo-10.jpg", 1200, ["Narsingdi textile", "Madhabdi textile market", "Bangladesh textile shop"], "any"],
  "photo-11": ["gallery/photo-11.jpg", 1200, ["Pohela Boishakh Dhaka", "Bangladesh Victory Day celebration", "Bangladesh Independence Day people"], "any"],
  "photo-12": ["gallery/photo-12.jpg", 1200, ["Eid prayer Bangladesh", "Eid jamaat Bangladesh", "Bangladesh crowd people", "Bangladesh mela crowd"], "any"],
};

// Skip party-political, official, violent, foreign, or otherwise unsuitable images.
export const banned = new RegExp(
  [
    // politics / named politicians / official ceremonies
    "awami", "bnp", "jamaat", "jamat", "shibir", "league", "hasina", "khaleda", "zia", "tarique", "tareq", "mujib", "yunus",
    "minister", "president", "prime", "parliament", "\\bmp\\b", "chief justice", "oath", "ambassador", "embassy", "governor",
    "islamization", "ballot", "candidate", "campaign", "election",
    // conflict / tragedy
    "protest", "clash", "violence", "riot", "dead", "death", "killed", "corpse", "fire", "arson", "strike", "hartal",
    "police", "army", "military", "rab\\b", "blood", "injur", "accident", "collapse", "rana plaza", "refugee", "rohingya",
    // foreign places that match "Bangladesh" by accident
    "sudan", "africa", "robben", "peacekeep", "congo", "liberia", "\\bun\\b",
    // non-photos / irrelevant objects
    "\\bmap\\b", "logo", "flag of", "coat of arms", "\\bseal\\b", "diagram", "chart", "poster", "stamp", "signature",
    "nissan", "toyota", "patrol", "aircraft", "airplane", "ship", "nude",
    // branded / off-topic results found on review
    "wiki", "visit of", "commissioner", "souls", "church", "christmas", "puja", "temple", "coach", "ansar",
    "cleaning my body", "bird", "kite", "eagle", "television", "\\bbtv\\b", "portrait", "headshot", "selfie",
    "kutupalong", "cox's bazar camp", "camp\\b", "diphtheria", "airport", "aviation", "kanchenjunga", "mountain", "tractor",
  ].join("|"),
  "i",
);

// The title or description must refer to Bangladesh (or a Bangladeshi place).
export const mustMatch =
  /bangladesh|bangladeshi|dhaka|narsingdi|narshingdi|madhabdi|gazipur|narayanganj|chittagong|chattogram|sylhet|rajshahi|khulna|barisal|rangpur|mymensingh|comilla|cumilla|bogra|bogura|jessore|kushtia|tangail|kishoreganj|faridpur|noakhali|feni|bengali|bangla\b/i;

// Results reviewed by hand and rejected.
export const rejected = new Set([
  "File:Bangladeshi 2014 election ballot paper (description).jpg",
  "File:Tarique Rahman and Zubaida Rahman at expatriate community meeting in New Otani Hotel, Tokyo, 2026-10-28.jpg",
  "File:Chief Justice Syed Refat Ahmed administered the oath of office to the newly appointed Chairman of the Bangladesh Public Service Commission Mobasser Monem.jpg",
  "File:Participatory seminar at Chittagong on Islamization of Law in Bangladesh 27.jpg",
  "File:Nissan Patrol Y60, Bangladesh. (35515221214).jpg",
  "File:Bangladesh Road in South Sudan.jpg",
  "File:Robben Island Primary School (01).jpg",
  "File:Visit of Magnus Brunner, to Bangladesh (P-070562-00-20).jpg",
  "File:Bangladesh Television administrative building.jpg",
  "File:Group of men and youth in Bangladesh 2010s.jpg",
  "File:Ansar Camp, Rajshahi Medical College Hospital, 2020.jpg",
  "File:Cleaning my body.jpg",
  "File:All Souls' Day celebration 01.jpg",
  "File:A red tractor with a trailer driving through a muddy village road in Bangladesh.jpg",
  "File:4-year-old Anowar pictured with his mum and brother after being treated for diphtheria by the UK's Emergency Medical Team in Kutupalong, Bangladesh (28040394749).jpg",
  "File:Civil Aviation Authority Bangladesh (CAAB) Elgin Crosswind FSX airport sweeper (25095683812).jpg",
  "File:Kanchenjunga view from Bangladesh.jpg",
]);
