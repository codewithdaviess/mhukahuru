"use client";

import { useState } from "react";

export type JournalPost = {
  category: string;
  title: string;
  description: string;
  date: string;
};

type JournalPostsProps = {
  posts: JournalPost[];
};

function formatPostDate(date: string) {
  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  const dateValue = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dateValue);
}

export function JournalPosts({ posts }: JournalPostsProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const hasMore = visibleCount < posts.length;

  return (
    <>
      <section
        aria-label="Upcoming journal articles"
        className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-1"
      >
        {posts.slice(0, visibleCount).map((blog) => (
          <article
            key={blog.title}
            className="flex flex-col rounded-xl bg-gray-50 p-6"
          >
            <h2 className="mt-4 text-xl font-semibold tracking-tight text-gray-900">
              {blog.title}
            </h2>
            <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-gray-600">
              {blog.description}
            </p>
            <time
              dateTime={blog.date}
              className="mt-6 text-xs font-medium text-gray-500"
            >
              {formatPostDate(blog.date)}
            </time>
          </article>
        ))}
      </section>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          disabled={!hasMore}
          onClick={() => setVisibleCount((count) => count + 3)}
          className={`rounded-md px-6 py-3 text-sm font-medium transition-colors ${
            hasMore
              ? "bg-black text-white hover:bg-gray-800"
              : "cursor-not-allowed bg-gray-200 text-gray-500"
          }`}
        >
          Read more
        </button>
      </div>
    </>
  );
}
