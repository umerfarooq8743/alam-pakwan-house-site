"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/types";
import { cn } from "@/lib/utils";

/** Accessible accordion (Radix): arrow keys move between questions, Enter/Space toggles. */
export function FaqAccordion({ faqs, className }: { faqs: Faq[]; className?: string }) {
  return (
    <Accordion.Root type="single" collapsible className={cn("divide-y divide-border border-y border-border", className)} data-testid="faq">
      {faqs.map((f) => (
        <Accordion.Item key={f.id} value={f.id} className="group">
          <Accordion.Header asChild>
            <h3>
              <Accordion.Trigger className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg text-heading transition-colors hover:text-accent-text sm:text-xl">
                {f.question}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition-[transform,background-color] duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:border-accent group-data-[state=open]:bg-accent/10">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </Accordion.Trigger>
            </h3>
          </Accordion.Header>
          <Accordion.Content className="faq-content overflow-hidden">
            <p className="max-w-3xl pb-6 pr-12 leading-relaxed text-fg-muted">{f.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
