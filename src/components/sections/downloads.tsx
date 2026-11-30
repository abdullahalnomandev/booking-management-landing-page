import { Download } from "lucide-react";
import { downloads } from "@/data/content";
import { Container } from "@/components/ui/container";

export function Downloads() {
  return (
    <section className="section-y-md">
      <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {downloads.map((d) => (
          <a
            key={d}
            href="/docs/placeholder.pdf"
            className="border-ink/20 hover:bg-ink flex items-center justify-between rounded-full border px-6 py-4 transition-colors hover:text-white"
          >
            Download {d}
            <Download className="size-4" />
          </a>
        ))}
      </Container>
    </section>
  );
}
