import { format, addDays } from "date-fns";
import dinnerPartyImg from "../assets/images/dinner-party.jpg";
import birthdayCakeImg from "../assets/images/birthday-cake.jpg";
import babyShowerImg from "../assets/images/baby-shower.jpg";
import hikingImg from "../assets/images/hiking.jpg";

export type EventStatus = "upcoming" | "past" | "draft";

export interface Guest {
  id: string;
  name: string;
  email: string;
  status: "going" | "maybe" | "no" | "invited";
  avatar?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  host: string;
  image: string;
  guests: Guest[];
  status: EventStatus;
}

export const MOCK_EVENTS: Event[] = [
  {
    id: "1",
    title: "Varun's 30th Birthday Dinner",
    description: "Join us for a night of great food, drinks, and celebration as Varun turns 30! No gifts please, just your presence.",
    date: format(addDays(new Date(), 7), "yyyy-MM-dd"),
    time: "19:00",
    location: "Lilia Ristorante, Brooklyn",
    host: "Varun",
    image: dinnerPartyImg,
    status: "upcoming",
    guests: [
      { id: "1", name: "Alex Chen", email: "alex@example.com", status: "going", avatar: "AC" },
      { id: "2", name: "Sarah Jones", email: "sarah@example.com", status: "maybe", avatar: "SJ" },
      { id: "3", name: "Mike Ross", email: "mike@example.com", status: "invited", avatar: "MR" },
      { id: "4", name: "Rachel Green", email: "rachel@example.com", status: "going", avatar: "RG" },
    ]
  },
  {
    id: "2",
    title: "Sunday Morning Hike",
    description: "Easy 4-mile loop at Griffith Park. Coffee and donuts afterwards!",
    date: format(addDays(new Date(), 2), "yyyy-MM-dd"),
    time: "08:00",
    location: "Griffith Park Trailhead",
    host: "Varun",
    image: hikingImg,
    status: "upcoming",
    guests: [
      { id: "1", name: "Alex Chen", email: "alex@example.com", status: "going", avatar: "AC" },
      { id: "5", name: "Tom Ford", email: "tom@example.com", status: "no", avatar: "TF" },
    ]
  },
  {
    id: "3",
    title: "Baby Shower for Emily",
    description: "Celebrating Emily and the little one on the way. Brunch will be served.",
    date: format(addDays(new Date(), 14), "yyyy-MM-dd"),
    time: "11:00",
    location: "Emily's Garden",
    host: "Jessica",
    image: babyShowerImg,
    status: "upcoming",
    guests: [
      { id: "6", name: "Emily Blunt", email: "emily@example.com", status: "going", avatar: "EB" },
    ]
  }
];
