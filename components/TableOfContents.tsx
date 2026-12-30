"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type TocEntry = { id: string; text: string; level: 2 | 3 };

// Both responsive menus share one observer. React owns the links, while
// the observer owns only aria-current so scrolling needs no React updates.
export function useActiveHeading(items: TocEntry[]) {
  const container = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = container.current;
    if (!root || !items.length) return;

    const links = new Map<string, HTMLAnchorElement[]>();
    for (const link of root.querySelectorAll<HTMLAnchorElement>(
      "[data-toc] a",
    )) {
      const id = link.getAttribute("href")!.slice(1);
      const group = links.get(id) ?? [];
      group.push(link);
      links.set(id, group);
    }

    let active: HTMLAnchorElement[] | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        let first: IntersectionObserverEntry | undefined;
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            (!first ||
              entry.boundingClientRect.top < first.boundingClientRect.top)
          ) {
            first = entry;
          }
        }
        if (!first) return;
        const next = links.get(first.target.id);
        if (next === active) return;
        active?.forEach((link) => link.removeAttribute("aria-current"));
        next?.forEach((link) => link.setAttribute("aria-current", "location"));
        active = next;
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 },
    );

    for (const { id } of items) {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    }
    return () => {
      observer.disconnect();
      active?.forEach((link) => link.removeAttribute("aria-current"));
    };
  }, [items]);

  return container;
}

export function TableOfContents({ items }: { items: TocEntry[] }) {
  if (items.length === 0) return null;

  let h2Index = 0;
  const numbered = items.map((it) => {
    if (it.level === 2) h2Index += 1;
    return { ...it, h2Index };
  });

  return (
    <nav data-toc aria-label="Table of contents" className="font-sans">
      <p className="mb-4 font-sans text-[0.62rem] font-bold uppercase tracking-[0.24em] text-editorial-red">
        Au sommaire
      </p>
      <ol className="border-l-2 border-editorial-red pl-5">
        {numbered.map((it, i) => {
          if (it.level === 2) {
            return (
              <li
                key={it.id}
                className={cn(
                  "grid grid-cols-[auto_1fr] items-baseline gap-x-3 py-2 leading-snug",
                  i > 0 && "border-t border-dotted border-neutral-200",
                )}
              >
                <span className="font-serif text-base italic font-semibold text-editorial-red">
                  {String(it.h2Index).padStart(2, "0")}
                </span>
                <a
                  href={`#${it.id}`}
                  className="text-[0.72rem] uppercase tracking-[0.14em] transition-colors hover:text-editorial-red text-neutral-700 aria-[current=location]:text-editorial-red"
                >
                  {it.text}
                </a>
              </li>
            );
          }
          return (
            <li key={it.id} className="pl-[1.7rem]">
              <a
                href={`#${it.id}`}
                className="relative block py-1 pl-4 text-[0.64rem] uppercase tracking-[0.16em] transition-colors hover:text-editorial-red before:absolute before:left-0 before:top-[0.7rem] before:h-px before:w-2 before:bg-neutral-400 text-neutral-500 aria-[current=location]:text-editorial-red"
              >
                {it.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
