import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { cn } from "@/lib/cn";
import PageBlock from "./PageBlock";
import PageItemBlock, { type PageContext } from "./PageItemBlock";
import type { PageItem } from "./pageLayout";

/** A framed panel of links, which visitors can fold when the owner allows it. */
export default function PageGroup({ group, links, index, page }: { group: PageItem; links: PageItem[]; index: number; page: PageContext }) {
  const [folded, setFolded] = useState(false);
  const { theme } = page;
  const open = !folded || !group.collapsible;

  const heading = (
    <span className="flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em]" style={{ color: theme.text }}>
      {group.title}
      <span className="rounded-full px-1.5 py-0.5 text-[10px] font-bold normal-case tracking-normal" style={{ background: theme.glass, color: theme.subtext }}>
        {links.length}
      </span>
      {group.collapsible && <LuChevronDown className={cn("h-4 w-4 transition-transform", !open && "-rotate-90")} />}
    </span>
  );

  return (
    <PageBlock index={index} className="relative mb-5 rounded-[28px] p-3" style={{ border: `1px solid ${theme.line}` }}>
      <div className="pointer-events-none absolute inset-0 rounded-[28px] opacity-40" style={{ background: theme.glass }} />
      <div className="relative">
        {group.collapsible ? (
          <button type="button" onClick={() => setFolded(open)} aria-expanded={open} className="w-full rounded-xl py-2">
            {heading}
          </button>
        ) : (
          <div className="py-2">{heading}</div>
        )}
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              key="links"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden px-1 pt-1"
            >
              {links.map((link, i) => (
                <PageItemBlock key={link.id} item={link} group={group} index={i} page={page} />
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </PageBlock>
  );
}
