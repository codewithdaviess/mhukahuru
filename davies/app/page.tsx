import { UserRound } from "lucide-react";

export const metadata = {
  title: "Davies Gotosa | About Me",
  description:
    "Learn about Davies Gotosa, a full-stack web developer focused on practical digital solutions and tourism technology.",
};

const expertise = [
  {
    title: "Full-Stack Web Development",
    description:
      "Building responsive websites and web applications, developing frontend interfaces and backend functionality, and integrating services using TypeScript, React, Next.js and Node.js.",
  },
  {
    title: "Software & Mobile Application Development",
    description:
      "Developing practical software solutions and mobile applications using C# and Flutter, with an emphasis on functionality, usability and maintainable code.",
  },
  {
    title: "Tourism Technology & Digital Distribution",
    description:
      "Helping tour operators and accommodation providers strengthen their online presence through website development, tourism experience listings, OTA onboarding and digital distribution.",
  },
  {
    title: "Digital Presence & Online Growth",
    description:
      "Supporting tourism businesses with their digital platforms, online visibility and connections to international travel marketplaces. I am particularly interested in helping African tourism businesses compete in the global travel market.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:px-8 sm:py-20">
      <header>
        <div
          aria-hidden="true"
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-500"
        >
          <UserRound size={40} strokeWidth={1.5} />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[#333333] sm:text-4xl">
          Davies Gotosa
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Full-Stack Web Developer
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <a
            href="https://github.com/daviesgotosa"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-gray-500"
          >
            GitHub
          </a>
          <a
            href="mailto:daviess.gotosa@gmail.com"
            className="underline underline-offset-4 hover:text-gray-500"
          >
            Email
          </a>
          <a
            href="https://calendly.com/daviess-gotosa"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-gray-500"
          >
            Calendly
          </a>
          <a
            href="https://www.linkedin.com/in/davies-gotosa/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-gray-500"
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section aria-labelledby="about-heading" className="mt-12">
        <h2
          id="about-heading"
          className="text-2xl font-semibold tracking-tight text-gray-900"
        >
          A little about me
        </h2>
        <div className="mt-4 space-y-4 text-base leading-7 text-gray-600">
          <p>
            My work spans software development, web design, mobile application
            development, and tourism technology. I have experience building
            digital solutions using TypeScript, C#, and Flutter, alongside
            developing websites and strengthening the online presence of tourism
            businesses. Since my time at Shearwater Victoria Falls, I have
            worked with more than five travel operators, helping them improve
            their digital presence and connect with the wider travel market. I
            currently work independently as a freelance developer and as a Web
            Designer and Developer at Tsoka Travel.
          </p>
          <p>
            My professional development includes training through ALX Africa
            and freeCodeCamp in South Africa, complemented by hands-on software
            engineering experience in the Victoria Falls tourism industry.
          </p>
        </div>
      </section>

      <section aria-labelledby="expertise-heading" className="mt-16">
        <h2
          id="expertise-heading"
          className="text-2xl font-semibold tracking-tight text-gray-900"
        >
          Areas of expertise
        </h2>
        <div className="mt-6 space-y-6">
          {expertise.map((area) => (
            <article key={area.title}>
              <h3 className="font-semibold text-gray-900">{area.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}
