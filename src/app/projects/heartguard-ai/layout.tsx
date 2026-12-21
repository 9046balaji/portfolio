import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "HeartGuard AI — AI-Powered Heart Health Companion",
    description:
        "An intelligent AI system that understands heart health — powered by 8 specialist AI agents, a fine-tuned medical model, and medical documents. Built with LangGraph, MedGemma, and access controls.",
    alternates: {
        canonical: "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/heartguard-ai",
    },
    openGraph: {
        title: "HeartGuard AI — AI-Powered Heart Health Companion",
        description:
            "An intelligent AI system with 8 specialist agents, fine-tuned MedGemma model, and medical documents — built for accuracy, privacy, and trust.",
        url: "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/heartguard-ai",
        type: "article",
    },
};

export default function HeartGuardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
