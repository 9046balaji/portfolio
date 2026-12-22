import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "PDF Tools — High-Throughput Document Processing Engine",
    description:
        "PDF processing project with Flask and FastAPI interfaces, Celery workers, OCR support and task status endpoints.",
    alternates: {
        canonical: "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/pdf-tools",
    },
    openGraph: {
        title: "PDF Tools — High-Throughput Document Processing Engine",
        description:
            "Enterprise PDF processing engine with 25+ operations, async Celery workers, OCR, and AES-256 encryption.",
        url: "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/pdf-tools",
        type: "article",
    },
};

export default function PDFToolsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
