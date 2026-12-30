import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import stylesheet from "../globals.css?url";
import mathStyles from "katex/dist/katex.min.css?url";

export const Route = createRootRoute({
  shellComponent: RootLayout,
  notFoundComponent: () => <h1>Page not found</h1>,
  head: () => ({
    links: [
      { rel: "stylesheet", href: mathStyles },
      { rel: "stylesheet", href: stylesheet },
      { rel: "icon", href: "/favicon.ico" },
    ],
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Pierre Lepagnol — AI Engineer & PhD in Computer Science" },
      { name: "author", content: "Pierre Lepagnol" },
      {
        name: "description",
        content:
          "Pierre Lepagnol holds a PhD in Computer Science from Université Paris-Saclay and writes about practical NLP, AI engineering, and small language models.",
      },
    ],
  }),
});

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-newsprint text-ink font-body">
        <TooltipProvider>
          <div className="mx-auto w-full max-w-7xl min-w-0 overflow-x-clip px-4 sm:px-6">
            <Header />
            <main className="py-4">{children}</main>
            <Footer />
          </div>
        </TooltipProvider>
        <Scripts />
      </body>
    </html>
  );
}
