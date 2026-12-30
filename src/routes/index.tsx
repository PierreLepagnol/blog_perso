import { createFileRoute, Link } from "@tanstack/react-router";
import { posts, projects } from "blog-catalog";
import { ArticleList } from "@/components/ArticleList";
import type { ComponentType } from "react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { ArrowRightIcon, DownloadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ProfileLinkProps = {
  url: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
};

const ProfileLink = ({ url, label, Icon }: ProfileLinkProps) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <Button asChild variant="outline" size="icon-lg" aria-label={label}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-700 no-underline hover:text-editorial-red hover:no-underline"
        >
          <Icon className="text-base" />
        </a>
      </Button>
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>
);

const Home = () => {
  const profiles = [
    {
      url: "https://github.com/PierreLepagnol",
      label: "GitHub",
      Icon: FaGithub,
    },
    {
      url: "https://twitter.com/LepagnolPierre",
      label: "X",
      Icon: FaXTwitter,
    },
    {
      url: "https://www.linkedin.com/in/pierre-lepagnol",
      label: "LinkedIn",
      Icon: FaLinkedinIn,
    },
  ];

  return (
    <div className="mx-auto grid max-w-6xl gap-10 py-4 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16 lg:py-7">
      <section id="articles" className="min-w-0 lg:col-start-2">
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <h1 className="text-4xl">Articles</h1>
          {posts.length > 0 && (
            <Link to="/posts" className="flex items-center gap-2 font-sans text-sm font-medium text-editorial-red">
              All articles <ArrowRightIcon size={16} />
            </Link>
          )}
        </div>
        <ArticleList />
      </section>

      <aside className="grid gap-7 sm:grid-cols-2 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:block lg:border-r lg:border-neutral-300 lg:pr-9">
        <section id="bio" className="text-neutral-800 lg:mb-8">
          <img
            width={1254}
            height={1254}
            src="/pierre-lepagnol.webp"
            alt="Pierre Lepagnol"
            className="mb-5 aspect-square w-36 rounded-sm object-cover sm:w-full"
          />
          <p className="leading-7">
            Freshly graduated PhD at LISN/Paris-Saclay University while
            being AI Scientist consultant at SCIAM. My research sits at the
            intersection of machine learning and natural language
            processing.
          </p>
          <p className="leading-7">
            I write about practical NLP, experimentation methods, and
            lessons learned from research to production work.
          </p>
          <Button asChild variant="outline" className="w-fit font-sans text-sm">
            <a
              href="/CV_PierreLepagnol2026.pdf"
              download
              className="no-underline hover:no-underline"
            >
              <DownloadIcon data-icon="inline-start" />
              Download CV (PDF)
            </a>
          </Button>
        </section>

        <div>
          <section id="current-roles" className="mb-7">
            <h2 className="mb-4 text-2xl">Current Roles</h2>
            <div className="flex flex-col gap-3 font-sans text-sm text-neutral-700">
              <div className="flex items-center justify-between gap-3">
                <p className="mb-0">PhD, LISN / Paris-Saclay University</p>
                <img
                  width={72}
                  height={24}
                  src="/logoLISN.svg"
                  alt="LISN logo"
                  className="h-5 w-auto shrink-0"
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="mb-0">AI Scientist, SCIAM</p>
                <img
                  width={72}
                  height={24}
                  src="/logoSciam.webp"
                  alt="SCIAM logo"
                  className="h-10 w-auto shrink-0 invert"
                />
              </div>
            </div>
          </section>
          <section id="profiles">
            <h2 className="mb-3 text-2xl">Profiles</h2>
            <p className="text-neutral-700">
              Reach me for research collaborations, consulting opportunities,
              or technical discussions.
            </p>
            <div className="flex gap-3">
              {profiles.map(({ url, label, Icon }) => (
                <ProfileLink key={url} url={url} label={label} Icon={Icon} />
              ))}
            </div>
          </section>
        </div>
      </aside>

      <section id="projects" className="lg:col-start-2">
        <h2 className="border-b-2 border-ink pb-4 text-3xl">Projects</h2>
        <div className="divide-y divide-neutral-300">
          {projects.map((project) => (
            <article key={project.title} className="py-5">
              <h3 className="font-serif text-xl font-bold tracking-tight mb-2">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-editorial-red transition-colors"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="text-base text-neutral-700 leading-relaxed mb-0">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export const Route = createFileRoute("/")({ component: Home });
