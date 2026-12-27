
import Link from "next/link";
import { JournalPosts, type JournalPost } from "./JournalPosts";

const blogIdeas: JournalPost[] = [
  {
    category: "Development",
    title: "Building useful digital products",
    description:
      "Notes on turning ideas into practical web and mobile applications.",
    date: "2027-01-12T00:00:00",
  },
  {
    category: "Tourism technology",
    title: "Helping travel businesses grow online",
    description:
      "Thoughts on strengthening tourism businesses’ digital presence.",
    date: "2027-01-19T00:00:00",
  },
  {
    category: "In practice",
    title: "From idea to production",
    description:
      "Lessons in designing, building, and launching software that solves real problems.",
    date: "2027-01-26T00:00:00",
  },
];

export const metadata = {
  title: "Kukura | Journal",
  description: "Notes and articles by Davies Gotosa.",
};

export default function JournalPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:px-8 sm:py-20">
      <header>
        <p className="text-sm font-medium tracking-wide text-gray-500">
          The Journal
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          Kukura.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-500">
          A journal of ideas and lessons. The first articles are coming soon.
        </p>
      </header>

      <JournalPosts posts={blogIdeas} />
    </main>
  );
}
