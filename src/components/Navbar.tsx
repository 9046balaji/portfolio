"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
    { name: "Home", href: "/#hero" },
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/#projects" },
    { name: "Skills", href: "/#skills" },
    { name: "Education", href: "/#education" },
    { name: "Certifications", href: "/#certifications" },
    { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const progressBar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            setScrolled(window.scrollY > 50);
            const height = document.documentElement.scrollHeight - window.innerHeight;
            if (progressBar.current) progressBar.current.style.transform = `scaleX(${height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0})`;
            const current = [...navLinks].reverse().find((link) => {
                const element = document.getElementById(link.href.split("#")[1]);
                return element && element.getBoundingClientRect().top <= 140;
            });
            setActiveSection(current?.href ?? "");
        };
        const handleScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
        update();
        const close = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", close);
        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
            window.removeEventListener("keydown", close);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-xl font-bold font-mono text-primary">
                            &lt;KBR /&gt;
                        </Link>
                    </div>

                    <div className="hidden lg:flex items-center gap-1">
                        <div className="flex items-baseline space-x-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    aria-current={activeSection === link.href ? "location" : undefined}
                                    className={`relative hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeSection === link.href ? "text-primary" : "text-text-secondary"}`}
                                >
                                    {link.name}
                                    <span aria-hidden="true" className={`absolute bottom-0 left-3 right-3 h-0.5 bg-primary origin-left transition-transform motion-reduce:transition-none ${activeSection === link.href ? "scale-x-100" : "scale-x-0"}`} />
                                </Link>
                            ))}
                        </div>
                        <div className="ml-4">
                            <ThemeToggle />
                        </div>
                    </div>

                    <div className="lg:hidden flex items-center gap-2.5">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2.5 rounded-xl border border-border bg-card-bg/60 text-text-secondary hover:text-primary hover:bg-card-bg active:scale-95 transition-all flex items-center justify-center min-w-[44px] min-h-[44px] "
                            aria-expanded={isOpen} aria-label="Toggle Navigation Menu"
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            <div ref={progressBar} aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 bg-primary/70 origin-left w-full" style={{ transform: "scaleX(0)" }} />

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden shadow-2xl"
                    >
                        <div className="px-4 pt-3 pb-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={activeSection === link.href ? "location" : undefined}
                                    className={`hover:text-primary hover:bg-card-bg active:bg-primary/10 block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeSection === link.href ? "text-primary bg-primary/10" : "text-text-secondary"}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
