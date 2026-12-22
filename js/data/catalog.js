/**
 * The sample collection. To add a design, copy one entry in CAT and change it.
 *
 *  id      short unique name, no spaces
 *  occ     wedding | engagement | valaikappu | housewarming | birthday
 *  fmt     print | digital | video
 *  motif   one of the names in js/motifs.js
 *  fr      "arch" for an arched top, leave out for a rectangle
 *  pat     kasavu | dots | stars  (background pattern)
 *  bg, fg, ac   card background, text and accent colours
 *  names, mid   names on the card and the small word between them
 */
export const TITLE = { wedding: "Wedding invitation", engagement: "Engagement", valaikappu: "Valaikappu", housewarming: "Housewarming", birthday: "Birthday" };
export const OCC = [["all", "All"], ["wedding", "Wedding"], ["engagement", "Engagement"], ["valaikappu", "Valaikappu"], ["housewarming", "Housewarming"], ["birthday", "Birthday"]];
export const FMT = [["all", "All formats"], ["print", "Printed card"], ["digital", "Digital invite"], ["video", "Video invite"]];
export const FMTN = { print: "Printed card", digital: "Digital invite", video: "Video invite" };
export const CAT = [
  { id: "gopura", name: "Gopura Vaibhavam", ta: "கோபுர வைபவம்", occ: "wedding", fmt: "print", motif: "gopuram", fr: "arch", pat: "kasavu", bg: "#F5E9D0", fg: "#4B1A20", ac: "#B07A1B", names: ["Karthik", "Meenakshi"], mid: "weds", date: "14 February 2027", venue: "Sri Vinayagar Mandapam", desc: "A temple tower rising over a cream arch, framed with kasavu stripes. A classic for a traditional muhurtham." },
  { id: "lotus", name: "Lotus Pond", ta: "தாமரைக் குளம்", occ: "wedding", fmt: "digital", motif: "lotus", pat: "dots", bg: "#0F4D3A", fg: "#F7EEDB", ac: "#F4CF73", names: ["Arun", "Kavya"], mid: "weds", date: "6 March 2027", venue: "Lakshmi Kalyana Mandapam", desc: "Deep green with a golden lotus. Made to open fast on WhatsApp and look good on every phone." },
  { id: "kasavu", name: "Kasavu Gold", ta: "கசவு தங்கம்", occ: "wedding", fmt: "video", motif: "lamp", pat: "kasavu", bg: "#FFF8E6", fg: "#6A1B2A", ac: "#C9921E", names: ["Vishnu", "Lakshmi"], mid: "weds", date: "21 April 2027", venue: "Amman Thirumana Mahal", desc: "A glowing kuthuvilakku on ivory silk. As a video invite the flames flicker and the names appear one by one." },
  { id: "mayil", name: "Peacock Feather", ta: "மயில் தோகை", occ: "wedding", fmt: "digital", motif: "peacock", pat: "stars", bg: "#0E3B4F", fg: "#FBF1DC", ac: "#E8B94A", names: ["Siva", "Nandhini"], mid: "weds", date: "9 May 2027", venue: "Nila Garden, Coimbatore", desc: "Peacock blues and greens with gold. Bold and modern while staying rooted in tradition." },
  { id: "temple", name: "Temple Walk", ta: "கோயில் நடை", occ: "engagement", fmt: "print", motif: "gopuram", fr: "arch", pat: "dots", bg: "#F8E1DC", fg: "#5B1F2D", ac: "#B24B5A", names: ["Hari", "Divya"], mid: "&", date: "24 January 2027", venue: "Bride's home, Peelamedu", desc: "Soft rose and a temple silhouette for an engagement at home with close family." },
  { id: "malli", name: "Jasmine Evening", ta: "மல்லிகை மாலை", occ: "engagement", fmt: "digital", motif: "jasmine", pat: "stars", bg: "#1B2250", fg: "#F3EEFF", ac: "#F4CF73", names: ["Rahul", "Anitha"], mid: "&", date: "13 February 2027", venue: "The Grand Hall", desc: "Strings of jasmine under a night sky. Romantic, calm and easy to share." },
  { id: "valai", name: "Bangle Garden", ta: "வளையல் தோட்டம்", occ: "valaikappu", fmt: "print", motif: "bangles", pat: "dots", bg: "#1E6B4A", fg: "#FFF5DA", ac: "#F6C85A", names: ["Priya"], mid: "valaikappu", date: "7 March 2027", venue: "Amman Mahal, Singanallur", desc: "Colourful bangles on green, the way the ceremony looks. Warm, festive and full of blessings." },
  { id: "thottil", name: "Cradle Song", ta: "தொட்டில் பாட்டு", occ: "valaikappu", fmt: "digital", motif: "cradle", pat: "dots", bg: "#FCE5D6", fg: "#6B2D2D", ac: "#C46A3C", names: ["Deepa"], mid: "valaikappu", date: "20 March 2027", venue: "Home, R.S. Puram", desc: "A swinging cradle in soft peach. A gentle invitation for a mother-to-be." },
  { id: "griha", name: "Griha Pravesham", ta: "கிருகப் பிரவேசம்", occ: "housewarming", fmt: "print", motif: "house", pat: "dots", bg: "#FFEFC2", fg: "#5A2D00", ac: "#C4501B", names: ["Annai Illam"], mid: "our new home", date: "21 February 2027", venue: "12, Gandhi Nagar, Thudiyalur", desc: "Turmeric yellow with a little house and a row of kolam dots. It feels like a doorstep blessing." },
  { id: "kolam", name: "Kolam Doorway", ta: "கோலம் வாசல்", occ: "housewarming", fmt: "digital", motif: "kolam", fr: "arch", pat: "stars", bg: "#5A1B26", fg: "#FBEFE0", ac: "#F4CF73", names: ["Sree Nilayam"], mid: "our new home", date: "28 February 2027", venue: "Saravanampatti", desc: "A glowing kolam on maroon in an arched doorway, drawn line by line in the video version." },
  { id: "nila", name: "Little Star", ta: "குட்டி நட்சத்திரம்", occ: "birthday", fmt: "digital", motif: "stars", pat: "stars", bg: "#162A5B", fg: "#F5F1FF", ac: "#F4CF73", names: ["Aadhira"], mid: "turns one", date: "10 April 2027", venue: "Blossom Party Hall", desc: "A moon and twinkling stars for a first birthday. Dreamy and sweet." },
  { id: "balloon", name: "Balloon Parade", ta: "பலூன் அணிவகுப்பு", occ: "birthday", fmt: "video", motif: "balloons", pat: "dots", bg: "#DFF1FF", fg: "#12315C", ac: "#D9701B", names: ["Rohan"], mid: "turns five", date: "2 May 2027", venue: "Funville, Gandhipuram", desc: "Floating balloons and bright colours. The video version bounces along with music." }
];
