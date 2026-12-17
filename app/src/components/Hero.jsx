import { ArrowRight } from "lucide-react";
import { Container } from "./ui";

export default function Hero() {
    return (
        <section
            aria-labelledby="portfolio-intro"
            className="relative flex min-h-[84svh] items-center overflow-hidden pb-16 pt-28 md:min-h-[90svh] md:pb-22 md:pt-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
            >
                <div className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.06] blur-[120px]" />
                <div className="absolute bottom-1/4 right-0 h-[400px] w-[400px] rounded-full bg-accent/[0.04] blur-[100px]" />
            </div>

            <Container className="relative z-10">
                <h1 id="portfolio-intro" className="mb-6 text-[clamp(1.75rem,7.2vw,5.75rem)] font-bold leading-[1.04] tracking-tighter text-text-primary md:mb-8">
                    <span className="block">Engineering software,</span>
                    <span className="block font-serif font-normal italic text-text-secondary">analysing data,</span>
                    <span className="block">driving decisions.</span>
                </h1>
                <p className="mb-7 max-w-[520px] text-base font-medium leading-relaxed text-text-secondary md:mb-9 md:text-lg">
                    I'm Prajith, a CS engineer and MBA candidate specialising in Business
                    Analytics. I build software and use data to inform business decisions.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                    <a
                        href="#projects"
                        className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-text-primary px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-7 sm:py-4"
                    >
                        View Work
                        <ArrowRight aria-hidden="true" size={15} />
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-7 sm:py-4"
                    >
                        Get in Touch
                    </a>
                </div>
                <p className="mt-7 flex items-center gap-2.5 text-[13px] font-medium text-text-tertiary md:mt-9">
                    <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
                    Open to opportunities
                </p>
            </Container>
        </section>
    );
}
