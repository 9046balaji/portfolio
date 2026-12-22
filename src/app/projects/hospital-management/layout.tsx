import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Hospital Management System — Appointment Scheduling",
    description:
        "Appointment management project built with Node.js, Express.js and PostgreSQL, including JWT authentication and scheduling checks.",
    alternates: {
        canonical: "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/hospital-management",
    },
    openGraph: {
        title: "Hospital Management System — Appointment Scheduling",
        description:
            "Appointment management project with scheduling checks and JWT authentication.",
        url: "https://portfolio-sable-tau-b7ysjwnjns.vercel.app/projects/hospital-management",
        type: "article",
    },
};

export default function HospitalManagementLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
