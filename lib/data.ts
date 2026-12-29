export type EventItem = {
  id: string;
  title: string;
  dateLabel: string;
  day: string;
  time: string;
  location: string;
  hype: number; // 0-100
  image: string;
  category?: string;
  going?: string;
  status?: "Upcoming" | "Draft";
  isPrivate?: boolean;
};

export const events: EventItem[] = [
  {
    id: "afro-vibes",
    title: "Afro Vibes Festival",
    dateLabel: "Sat, Jan 10",
    day: "SAT, JAN 10",
    time: "6:00 PM",
    location: "Michael Okpara Square, Enugu",
    hype: 88,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
  },
  {
    id: "outdoor-cinema",
    title: "Enugu Outdoor Cinema",
    dateLabel: "Fri, Jan 16",
    day: "FRI, JAN 16",
    time: "7:30 PM",
    location: "Filmhouse, Enugu",
    hype: 76,
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
  },
  {
    id: "rooftop-drinks",
    title: "Rooftop Chill & Drinks",
    dateLabel: "Sun, Jan 18",
    day: "SUN, JAN 18",
    time: "4:00 PM",
    location: "Skyline Lounge, Enugu",
    hype: 81,
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
  },
  {
    id: "techno-pulse",
    title: "Techno Pulse Night",
    dateLabel: "Sat, Jan 24",
    day: "SAT, JAN 24",
    time: "9:00 PM",
    location: "Polo Park, Enugu",
    hype: 94,
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80",
  },
];

export const featuredEvent = {
  title: "Hype Night 2025",
  location: "Enugu · Okpara Avenue",
  date: "Sat, Dec 20 · 8:00 PM",
  going: "+2.4k going",
  hype: 92,
  image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1000&q=80",
  target: "2027-02-15T20:00:00.000Z",
};

export const djs = [
  { rank: 1, name: "DJ Kaywise", rating: 4.9, events: 24, engagement: "98k", delta: 2, image: "https://i.pravatar.cc/150?img=12" },
  { rank: 2, name: "DJ Spinall", rating: 4.8, events: 19, engagement: "76k", delta: 2, image: "https://i.pravatar.cc/150?img=15" },
  { rank: 3, name: "DJ Nova", rating: 4.7, events: 15, engagement: "61k", delta: 2, image: "https://i.pravatar.cc/150?img=32" },
];

export const hangouts = [
  {
    id: "campus-rave",
    tag: "CAMPUS RAVE",
    title: "Campus Rave",
    place: "Enugu · UNN",
    when: "TONIGHT",
    host: "Chidi O.",
    hostMeta: "UNN · Computer Science",
    hostImage: "https://i.pravatar.cc/150?img=11",
    meetingPoint: "UNN Gate",
    time: "5:30 PM",
    going: 4,
    spotsLeft: 2,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900&q=80",
  },
  {
    id: "sunset-chills",
    tag: "FOOD & GAMES",
    title: "Sunset Chills & Games",
    place: "Enugu · ESUT",
    when: "SAT, JUN 14",
    host: "Adaeze N.",
    hostMeta: "ESUT · Mass Comm",
    hostImage: "https://i.pravatar.cc/150?img=45",
    meetingPoint: "ESUT Main Gate",
    time: "4:00 PM",
    going: 6,
    spotsLeft: 4,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80",
  },
  {
    id: "rooftop-movie",
    tag: "MOVIE NIGHT",
    title: "Rooftop Movie Night",
    place: "Enugu · UNN",
    when: "FRI, JUN 20",
    host: "Ifeanyi K.",
    hostMeta: "UNN · Architecture",
    hostImage: "https://i.pravatar.cc/150?img=52",
    meetingPoint: "UNN Main Gate",
    time: "7:00 PM",
    going: 3,
    spotsLeft: 3,
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900&q=80",
  },
];

export const savedEvents = [
  { id: "hype-night", title: "Hype Night 2025 Enugu", dateLabel: "SAT, JUN 14", location: "Enugu", target: "2027-01-08T20:00:00.000Z", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=80" },
  { id: "esut-fresher", title: "ESUT Fresher's Night", dateLabel: "FRI, JUN 20", location: "Enugu", target: "2027-01-03T18:00:00.000Z", image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=900&q=80" },
  { id: "afrobeats-fest", title: "Afrobeats Fest", dateLabel: "SAT, JUL 12", location: "Enugu", target: "2027-02-05T19:00:00.000Z", image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=900&q=80" },
];

export const profileEvents = [
  { id: "afrobeats-chill", title: "Afrobeats & Chill: Enugu Nights", dateLabel: "SAT, JUN 14", day: "Sat, Jun 14", time: "7:00 PM", location: "MIA Lounge, Enugu", hype: 90, status: "Upcoming", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80" },
  { id: "unn-block-party", title: "UNN Campus Block Party", dateLabel: "FRI, JUN 20", day: "Fri, Jun 20", time: "4:00 PM", location: "Nsukka, UNN Freedom Park", hype: 88, status: "Upcoming", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80" },
  { id: "private-rooftop", title: "Private Rooftop Hangout", dateLabel: "JUN 28", day: "Jun 28", time: "8:00 PM", location: "Enugu · By Invite Only", hype: 0, status: "Draft", isPrivate: true, image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&q=80" },
];