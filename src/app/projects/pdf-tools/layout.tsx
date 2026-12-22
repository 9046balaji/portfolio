import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "PDF Tools — Document Processing",
    description:
        "PDF processing project with Flask and FastAPI interfaces, Celery workers, OCR support and task status endpoints.",
    alternates: {
        canonical: "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/pdf-tools",
    },
    openGraph: {
        title: "PDF Tools — Document Processing",
        description:
            "PDF processing project with Flask and FastAPI interfaces, background workers and OCR support.",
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
