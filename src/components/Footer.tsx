"use client";

import { Github, Linkedin, Code, Mail, Heart } from "lucide-react";
import Link from "next/link";

const socialLinks = [
    { icon: Github, href: "https://github.com/9046balaji", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/konda-balaji-rao/", label: "LinkedIn" },
    { icon: Code, href: "https://leetcode.com/u/KBalajiRao/", label: "LeetCode" },
    { icon: Mail, href: "mailto:balajikonda9046@gmail.com", label: "Email" },
];

const quickLinks = [
    { name: "Home", href: "/#hero" },
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/#projects" },
    { name: "Skills", href: "/#skills" },
    { name: "Education", href: "/#education" },
    { name: "Contact", href: "/#contact" },
];

export default function Footer() {
    return (
        <footer className="py-12 border-t border-border">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="text-2xl font-bold font-mono text-primary">
                            &lt;KBR /&gt;
                        </Link>
                        <p className="text-text-tertiary text-sm">
                            DevOps &amp; MLOps Engineer bridging cloud-native infrastructure, automation, and applied AI systems.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target={social.href.startsWith("mailto") ? undefined : "_blank"}
                                        rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                                        className="w-10 h-10 rounded-lg bg-card-bg border border-border flex items-center justify-center hover:bg-card-bg-hover hover:border-primary/50 transition-all"
                                        aria-label={social.label}
                                    >
                                        <Icon className="w-4 h-4 text-text-tertiary hover:text-foreground" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-text-primary font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        href={link.href}
                                        className="text-text-tertiary hover:text-primary transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-text-primary font-semibold mb-4">Get In Touch</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="text-text-tertiary">
                                <span className="text-text-muted">Email:</span>{" "}
                                <a href="mailto:balajikonda9046@gmail.com" className="hover:text-primary transition-colors">
                                    balajikonda9046@gmail.com
                                </a>
                            </li>
                            <li className="text-text-tertiary">
                                <span className="text-text-muted">Location:</span>{" "}
                                Guntur, Andhra Pradesh, India
                            </li>
                            <li className="text-text-tertiary">
                                <span className="text-text-muted">Status:</span>{" "}
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium">Open to opportunities</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                    <Link href="/#hero" className="text-sm text-text-secondary hover:text-primary transition-colors">Back to top ↑</Link>
                    <p className="text-text-muted text-sm">
                        © {new Date().getFullYear()} Konda Balaji Rao. All rights reserved.
                    </p>
                    <p className="text-text-muted text-sm flex items-center gap-1">
                        Built with <Heart className="w-3 h-3 text-red-500 fill-current" /> using Next.js, Tailwind CSS & Framer Motion
                    </p>
                </div>
            </div>
        </footer>
    );
}

