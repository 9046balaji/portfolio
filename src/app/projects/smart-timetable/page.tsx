import type { Metadata } from "next";
import SmartTimetableContent from "./SmartTimetableContent";

const url = "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/smart-timetable";
const description =
  "Academic scheduling with Next.js, FastAPI, PostgreSQL, Celery, Redis and OR-Tools CP-SAT. A source-based case study with explicit validation and release boundaries.";

export const metadata: Metadata = {
  title: "Smart Timetable Management System",
  description,
  alternates: { canonical: url },
  openGraph: {
    title: "Smart Timetable Management System",
    description,
    url,
    type: "website",
    images: [{ url: "/assets/profile.jpg", alt: "Konda Balaji Rao" }],
  },
};

export default function SmartTimetable() {
  return <SmartTimetableContent />;
}
