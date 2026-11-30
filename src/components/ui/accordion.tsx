"use client";

import { useState } from "react";
import * as A from "@radix-ui/react-accordion";
import { motion } from "motion/react";
import type { Faq } from "@/types";

const EASE = [0.4, 0, 0.2, 1] as const;

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState(items[0]?.question ?? "");

  return (
    <A.Root
      type="single"
      collapsible
      value={open}
      onValueChange={setOpen}
      className="flex flex-col gap-[max(0.6rem,1.15vw)]"
    >
      {items.map((f) => {
        const isOpen = open === f.question;
        return (
          <A.Item
            key={f.question}
            value={f.question}
            className="border-ink/80 hover:bg-sand/35 data-[state=open]:border-sand relative isolate overflow-hidden rounded-[max(4px,0.4vw)] border bg-white transition-[background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <motion.span
              aria-hidden
              initial={false}
              animate={{ scaleY: isOpen ? 1 : 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="bg-sand absolute inset-0 -z-10 origin-top"
            />
            <A.Header>
              <A.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-[max(1.1rem,2.3vw)] py-[max(1rem,1.9vw)] text-left text-[max(0.95rem,1.55vw)] font-medium">
                {f.question}
                <span className="border-ink relative size-[max(1.5rem,2.6vw)] shrink-0 rounded-full border">
                  <span className="bg-ink absolute top-1/2 left-1/2 h-[1.5px] w-[45%] -translate-1/2" />
                  <span className="bg-ink absolute top-1/2 left-1/2 h-[45%] w-[1.5px] -translate-1/2 transition-[rotate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
                </span>
              </A.Trigger>
            </A.Header>
            <A.Content forceMount asChild>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="max-w-[max(18rem,58vw)] px-[max(1.1rem,2.3vw)] pb-[max(1.1rem,2.1vw)] text-[max(0.8rem,1.15vw)] leading-[1.55]">
                  {f.answer}
                </p>
              </motion.div>
            </A.Content>
          </A.Item>
        );
      })}
    </A.Root>
  );
}
