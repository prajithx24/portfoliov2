import { FadeIn } from "./animations";
import { Container, SectionLabel, SectionHeading } from "./ui";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
    const imageRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
    const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

    return (
        <section id="about" className="overflow-hidden py-18 md:py-24">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-12 lg:gap-y-10 items-start">
                    {/* Image Column */}
                    <div className="lg:col-span-5 order-3 lg:order-1 lg:self-center" ref={imageRef}>
                        <FadeIn delay={0.2} direction="right">
                            <div className="relative group">
                                <div className="absolute -inset-6 bg-accent/8 rounded-[2.5rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                <motion.div
                                    style={{ scale: imageScale }}
                                    className="relative rounded-[1.5rem] overflow-hidden border border-border-subtle bg-surface-elevated aspect-[4/3] lg:aspect-[5/6]"
                                >
                                    <picture className="block h-full w-full">
                                        <source type="image/webp" srcSet="/portrait-480.webp 480w, /portrait-768.webp 768w, /portrait-1024.webp 1024w"
                                            sizes="(min-width: 1024px) 400px, calc(100vw - 48px)" />
                                        <img src="/portrait.png" alt="Prajith P" width={1024} height={682} loading="lazy" decoding="async"
                                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out" />
                                    </picture>
                                    <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent pointer-events-none" />
                                </motion.div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Content Column */}
                    <div className="lg:col-span-7 order-1 lg:order-2 lg:self-center">
                        <FadeIn>
                            <SectionLabel>About</SectionLabel>
                        </FadeIn>
                        <FadeIn delay={0.1}>
                            <SectionHeading className="mb-7 md:mb-9">
                                Bridging business and engineering.
                            </SectionHeading>
                        </FadeIn>

                        <div className="space-y-5">
                            <FadeIn delay={0.2}>
                                <p className="text-text-secondary text-[16px] md:text-[17px] leading-[1.9]">
                                    My B.Tech in Computer Science helps me understand how software is built. My MBA in Business Analytics helps me evaluate which problems to solve and how evidence can guide decisions.
                                </p>
                            </FadeIn>
                            <FadeIn delay={0.3}>
                                <p className="text-text-secondary text-[16px] md:text-[17px] leading-[1.9]">
                                    My projects connect these perspectives. I’ve analysed EV retail and airfare markets, built interactive decision dashboards, and designed a product catalogue and ordering workflow.
                                </p>
                            </FadeIn>
                        </div>

                    </div>

                    <div className="order-2 lg:order-3 lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1.3fr] gap-6 lg:gap-8 border-t border-border-subtle pt-6">
                            <FadeIn delay={0.4}>
                                <div>
                                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                                        Currently
                                    </h3>
                                    <p className="text-text-primary text-[15px] font-semibold">
                                        MBA Candidate
                                    </p>
                                    <p className="text-text-secondary text-[13px] mt-1.5 leading-relaxed">
                                        Business Analytics, Strategy, Marketing, Product Thinking
                                    </p>
                                </div>
                            </FadeIn>
                            <FadeIn delay={0.5}>
                                <div>
                                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-2">
                                        Background
                                    </h3>
                                    <p className="text-text-primary text-[15px] font-semibold">
                                        BTech Computer Science & Engineering
                                    </p>
                                    <p className="text-text-secondary text-[13px] mt-1.5">
                                        APJ Abdul Kalam Technological University
                                    </p>
                                </div>
                            </FadeIn>
                        <FadeIn delay={0.6} className="sm:col-span-2 lg:col-span-1">
                            <div>
                                <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-3">
                                    Interests
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {["Software Dev", "AI", "Product Development", "Design Systems", "Photography", "Branding"].map((i) => (
                                        <span
                                            key={i}
                                            className="text-[11px] font-medium text-text-secondary bg-surface-muted border border-border-subtle px-4 py-2 rounded-full hover:border-accent/40 transition-colors"
                                        >
                                            {i}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </Container>
        </section>
    );
}
