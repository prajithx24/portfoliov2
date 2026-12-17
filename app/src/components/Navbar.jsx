import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { Container } from "./ui";
import { Sun, Moon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
];

function NavPills({ activeSection, onNavigate, mobile = false }) {
    const groupRef = useRef(null);
    const activeLinkRef = useRef(null);
    const pillRef = useRef(null);

    useLayoutEffect(() => {
        const indicator = pillRef.current;
        const activeLink = activeLinkRef.current;
        if (!activeLink) return;

        const alignPill = () => {
            indicator.style.width = `${activeLink.offsetWidth}px`;
            indicator.style.height = `${activeLink.offsetHeight}px`;
            indicator.style.transform = `translate(${activeLink.offsetLeft}px, ${activeLink.offsetTop}px)`;
        };
        alignPill();
        const observer = new ResizeObserver(alignPill);
        observer.observe(groupRef.current);
        observer.observe(activeLink);
        return () => observer.disconnect();
    }, [activeSection]);

    return (
        <div ref={groupRef} className={`relative flex gap-1 ${mobile ? "flex-col" : "items-center"}`}>
            <span ref={pillRef} aria-hidden="true"
                className={`nav-active-pill pointer-events-none absolute left-0 top-0 rounded-full bg-surface-muted ${activeSection ? "opacity-100" : "opacity-0"}`} />
            {navLinks.map((link) => {
                const active = activeSection === link.href;
                return (
                    <a key={link.href} href={link.href}
                        ref={active ? activeLinkRef : undefined}
                        aria-current={active ? "location" : undefined}
                        onClick={(event) => onNavigate(event, link.href, mobile)}
                        className={`relative rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${mobile ? "px-5 py-2.5 text-base font-semibold" : "px-5 py-2 text-[12px] font-semibold uppercase tracking-widest"} ${active ? "text-text-primary" : "text-text-secondary hover:text-text-primary"}`}
                    >
                        {link.label}
                    </a>
                );
            })}
        </div>
    );
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
    const [activeSection, setActiveSection] = useState("");
    const themeTransition = useRef(null);
    const pendingSection = useRef(null);
    const menuButton = useRef(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const onScroll = () => {
            const pastHeroTop = window.scrollY > 40;
            setScrolled(pastHeroTop);
            if (!pastHeroTop && !pendingSection.current) setActiveSection("");
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        const clearPending = () => { pendingSection.current = null; };
        window.addEventListener("scrollend", clearPending);

        // IntersectionObserver for active section tracking
        const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
        const observers = [];
        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting) return;
                    const section = `#${id}`;
                    const pending = pendingSection.current;
                    if (pending && pending.href !== section && performance.now() < pending.expires) return;
                    pendingSection.current = null;
                    setActiveSection(section);
                },
                { rootMargin: "-40% 0px -55% 0px" }
            );
            observer.observe(el);
            observers.push(observer);
        });

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("scrollend", clearPending);
            observers.forEach((o) => o.disconnect());
        };
    }, []);

    function navigateTo(event, href, mobile) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        pendingSection.current = reducedMotion ? null : { href, expires: performance.now() + 1200 };
        setActiveSection(href);
        if (mobile) {
            setMobileOpen(false);
            menuButton.current?.focus({ preventScroll: true });
        }
    }

    const toggleTheme = (event) => {
        if (themeTransition.current) return;

        const root = document.documentElement;
        const newDark = !isDark;
        const applyTheme = () => {
            root.classList.toggle("dark", newDark);
            setIsDark(newDark);
            localStorage.setItem("theme", newDark ? "dark" : "light");
        };

        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            applyTheme();
            return;
        }

        const button = event.currentTarget.getBoundingClientRect();
        const x = button.left + button.width / 2;
        const y = button.top + button.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        root.style.setProperty("--theme-wipe-origin", `${x}px ${y}px`);
        root.style.setProperty("--theme-wipe-radius", `${Math.ceil(radius) + 1}px`);
        root.classList.add("theme-wiping");

        const transition = document.startViewTransition(() => flushSync(applyTheme));
        themeTransition.current = transition;

        const clearWipe = () => {
            root.classList.remove("theme-wiping");
            root.style.removeProperty("--theme-wipe-origin");
            root.style.removeProperty("--theme-wipe-radius");
            themeTransition.current = null;
        };
        transition.finished.then(clearWipe, clearWipe);
    };

    return (
        <nav aria-label="Primary" className="fixed top-0 left-0 right-0 z-50 pt-4 md:pt-6">
            <Container>
                <div className="flex items-center justify-between">
                    {/* Brand */}
                    <div className={`flex items-center rounded-full transition-all duration-500 p-2 px-4 ${scrolled ? "bg-surface/90 backdrop-blur-xl border border-border shadow-sm" : "border border-transparent"}`}>
                        <a
                            href="#"
                            onClick={() => {
                                pendingSection.current = null;
                                setActiveSection("");
                                setMobileOpen(false);
                            }}
                            className="font-sans font-bold text-2xl tracking-tighter text-text-primary hover:text-accent transition-colors duration-300 lowercase"
                        >
                            prajith
                        </a>
                    </div>

                    {/* Desktop nav capsule */}
                    <div className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-500 ${scrolled ? "bg-surface/90 backdrop-blur-xl border-border shadow-sm" : "bg-surface-elevated/50 backdrop-blur-md border-border-subtle"}`}>
                        <NavPills activeSection={activeSection} onNavigate={navigateTo} />
                    </div>

                    {/* Desktop Right Controls Capsule */}
                    <div className={`hidden md:flex items-center p-1.5 rounded-full border transition-all duration-500 ${scrolled ? "bg-surface/90 backdrop-blur-xl border-border shadow-sm" : "bg-text-primary/5 backdrop-blur-md border-transparent"}`}>
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-surface-elevated text-text-secondary hover:text-text-primary transition-all duration-300 bg-surface shadow-sm active:scale-90"
                            aria-label="Toggle theme"
                            aria-pressed={isDark}
                        >
                            {isDark ? <Sun size={15} strokeWidth={2.5} /> : <Moon size={15} strokeWidth={2.5} />}
                        </button>
                    </div>

                    {/* Premium Mobile Controls */}
                    <div className="flex items-center gap-2 md:hidden">
                        {/* Theme Toggle - Standalone Pill */}
                        <button
                            type="button"
                            onClick={toggleTheme}
                            className={`p-2.5 rounded-full transition-all duration-300 active:scale-90 ${scrolled || mobileOpen ? "bg-surface/95 backdrop-blur-xl shadow-sm border border-border text-text-secondary hover:text-text-primary" : "bg-transparent border border-transparent text-text-primary"}`}
                            aria-label="Toggle theme"
                            aria-pressed={isDark}
                        >
                            {isDark ? <Sun size={15} strokeWidth={2.5} /> : <Moon size={15} strokeWidth={2.5} />}
                        </button>

                        {/* Menu Toggle - Editorial Pill */}
                        <button
                            type="button"
                            ref={menuButton}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full transition-all duration-300 active:scale-95 ${scrolled || mobileOpen ? "bg-surface/95 backdrop-blur-xl shadow-sm border border-border" : "bg-transparent border border-transparent"}`}
                            aria-label="Toggle menu"
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-navigation"
                        >
                            <span className="text-[11px] font-bold tracking-widest uppercase text-text-primary">
                                {mobileOpen ? "Close" : "Menu"}
                            </span>
                            <div className="flex flex-col gap-[4px] justify-center items-center h-full pt-[2px]">
                                <span className={`block w-3.5 h-[1.5px] bg-text-primary transition-transform duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[2.75px]" : ""}`} />
                                <span className={`block w-3.5 h-[1.5px] bg-text-primary transition-transform duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[2.75px]" : ""}`} />
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown Panel */}
                <motion.div
                    id="mobile-navigation"
                    inert={!mobileOpen}
                    initial={false}
                    animate={{ opacity: mobileOpen ? 1 : 0, y: mobileOpen || reducedMotion ? 0 : -8 }}
                    transition={{ duration: reducedMotion ? 0 : mobileOpen ? 0.22 : 0.16 }}
                    onKeyDown={(event) => {
                        if (event.key !== "Escape") return;
                        setMobileOpen(false);
                        menuButton.current?.focus();
                    }}
                    className={`md:hidden mt-3 absolute left-0 right-0 px-4 z-40 ${mobileOpen ? "" : "pointer-events-none"}`}
                >
                    <div className="flex flex-col gap-1 p-3 bg-surface/95 backdrop-blur-2xl border border-border rounded-3xl shadow-2xl">
                        <NavPills mobile activeSection={activeSection} onNavigate={navigateTo} />
                    </div>
                </motion.div>
            </Container>
        </nav>
    );
}
