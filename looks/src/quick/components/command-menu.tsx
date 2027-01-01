import * as React from "react";
import { ArrowDown, ArrowUp, CornerDownLeft, Search } from "lucide-react";
import { projectsData } from "@quick/data/projectsData";
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
} from "@quick/components/ui/command";

export function CommandMenu({ variant = "compact" }: { variant?: "compact" | "search" }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if ((event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) ||
          (event.key === "/" && !event.metaKey && !event.ctrlKey && !typing)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectProject = (slug: string) => {
    setOpen(false);
    if (window.location.pathname !== "/") {
      window.location.assign(`/?project=${encodeURIComponent(slug)}#projects`);
      return;
    }
    window.dispatchEvent(new CustomEvent("select-portfolio-project", { detail: slug }));
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search projects"
        className={variant === "search"
          ? "flex h-10 items-center gap-3 rounded-2xl border border-white/[0.05] bg-[#141216] px-4 text-left text-[15px] text-zinc-300 transition hover:bg-[#1c1a1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
          : "inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#141216] px-3 py-2 text-sm text-zinc-300 hover:bg-[#1c1a1f]"}
      >
        <Search aria-hidden="true" className="size-4 shrink-0 text-zinc-400" />
        <span>Search projects</span>
        <kbd className="rounded-md bg-[#28252c] px-1.5 py-0.5 text-xs text-zinc-300">/</kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search projects" description="Find and open a portfolio project." showCloseButton={false}>
        <CommandInput placeholder="Search projects..." className="border-none focus:ring-0" />
        <CommandList className="p-2">
          <CommandEmpty>No projects found.</CommandEmpty>
          <CommandGroup heading="Projects">
            {projectsData.map((project) => (
              <CommandItem key={project.slug} value={`${project.title} ${project.imageTitle} ${project.slug}`} onSelect={() => selectProject(project.slug)} className="cursor-pointer rounded-lg py-3">
                <img src={project.src} alt="" className="mr-2 size-8 rounded-md object-cover" />
                <span>{project.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
        <div className="flex items-center gap-4 border-t border-white/10 px-4 py-3 text-[11px] text-zinc-500">
          <span className="flex items-center gap-1"><ArrowUp className="size-3" /><ArrowDown className="size-3" /> Navigate</span>
          <span className="flex items-center gap-1"><CornerDownLeft className="size-3" /> Select</span>
          <span className="ml-auto">Esc to close</span>
        </div>
      </CommandDialog>
    </>
  );
}
