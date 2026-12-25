"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowLeft, Github, Calendar, Users, UserCheck, Building2, Shield, Database,
    Server, Lock, ClipboardList, Activity, CheckCircle,
    Key, Globe, LayoutDashboard, Terminal
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectStats from "@/components/ProjectStats";

const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "features", label: "Features", icon: Activity },
    { id: "api", label: "API Docs", icon: Server },
    { id: "database", label: "Database", icon: Database },
    { id: "security", label: "Security", icon: Shield },
];

const keyStats = [
    { value: "5", label: "Core Modules", icon: Building2 },
    { value: "Roles", label: "Authorization middleware", icon: Lock },
    { value: "REST", label: "API endpoints", icon: Globe },
    { value: "JWT", label: "Authentication", icon: Key },
];

const techStack = ["Node.js", "Express.js", "PostgreSQL", "Bootstrap 5", "JWT", "Bcrypt", "Helmet"];

// Overview Tab
function OverviewTab() {
    return (
        <div className="space-y-8">
            {/* The Challenge */}
            <section className="prose dark:prose-invert max-w-none">
                <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-2">
                    <ClipboardList className="text-primary" /> The Challenge
                </h2>
                <p className="text-text-secondary leading-relaxed text-lg">
                    Hospitals need efficient systems to manage the complex relationships between patients, doctors,
                    departments, and appointments. Manual scheduling leads to double-bookings, missed appointments,
                    and poor patient experience. This system provides a centralized solution for healthcare administration.
                </p>
            </section>

            {/* Architecture Flow Diagram */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Server className="text-secondary" /> System Architecture Flow
                </h2>
                <p className="text-text-tertiary mb-6">
                    A layered architecture with Express.js server handling API routes, middleware for security,
                    models for data access, and PostgreSQL for persistence.
                </p>

                {/* Flow Diagram */}
                <div className="flex flex-col items-center space-y-4 font-mono text-sm">
                    {/* CLIENT LAYER */}
                    <div className="px-6 py-3 bg-blue-100 dark:bg-blue-500/20 border border-blue-300 dark:border-blue-500/50 rounded-lg text-blue-600 dark:text-blue-300 w-full max-w-2xl">
                        <div className="font-bold text-center mb-2">🌐 CLIENT LAYER (Web Browser)</div>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {["HTML", "CSS", "JavaScript", "Bootstrap 5"].map(t => (
                                <span key={t} className="px-2 py-1 bg-blue-200 dark:bg-blue-500/30 rounded text-xs">{t}</span>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-0.5 h-6 bg-border"></div>
                        <span className="text-xs text-text-muted bg-surface px-2 py-1 rounded">HTTP/HTTPS</span>
                        <div className="w-0.5 h-6 bg-border"></div>
                    </div>

                    {/* SERVER LAYER */}
                    <div className="px-6 py-3 bg-purple-100 dark:bg-purple-500/20 border border-purple-300 dark:border-purple-500/50 rounded-lg text-purple-600 dark:text-purple-300 w-full max-w-2xl">
                        <div className="font-bold text-center mb-2">⚡ SERVER LAYER (Node.js)</div>
                        <div className="text-xs text-text-tertiary text-center mb-2">Express.js Server (server.js)</div>
                    </div>

                    <div className="w-0.5 h-6 bg-border"></div>

                    {/* MIDDLEWARE */}
                    <div className="px-6 py-3 bg-yellow-100 dark:bg-yellow-500/20 border border-yellow-500/50 rounded-lg text-yellow-900 dark:text-yellow-300 w-full max-w-2xl">
                        <div className="font-bold text-center mb-2">🛡️ MIDDLEWARE LAYER</div>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {["Helmet Security", "CORS Policy", "Rate Limiter", "JWT Verify", "Auth Middleware"].map(m => (
                                <span key={m} className="px-2 py-1 bg-yellow-500/30 rounded text-xs">{m}</span>
                            ))}
                        </div>
                    </div>

                    <div className="w-0.5 h-6 bg-border"></div>

                    {/* API ROUTES */}
                    <div className="px-6 py-3 bg-teal-100 dark:bg-teal-500/20 border border-teal-300 dark:border-teal-500/50 rounded-lg text-teal-600 dark:text-teal-300 w-full max-w-2xl">
                        <div className="font-bold text-center mb-2">🔀 API ROUTES</div>
                        <div className="flex flex-wrap justify-center gap-2">
                            {["/api/departments", "/api/patients", "/api/doctors", "/api/appointments", "/api/auth"].map(route => (
                                <div key={route} className="px-2 py-1 bg-teal-500/30 rounded text-xs text-center">{route}</div>
                            ))}
                        </div>
                    </div>

                    <div className="w-0.5 h-6 bg-border"></div>

                    {/* MODELS */}
                    <div className="px-6 py-3 bg-orange-100 dark:bg-orange-500/20 border border-orange-300 dark:border-orange-500/50 rounded-lg text-orange-600 dark:text-orange-300 w-full max-w-2xl">
                        <div className="font-bold text-center mb-2">📦 MODELS LAYER</div>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {["Department Model", "Patient Model", "Doctor Model", "Appointment Model", "User Model"].map(m => (
                                <span key={m} className="px-2 py-1 bg-orange-500/30 rounded text-xs">{m}</span>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-0.5 h-6 bg-border"></div>
                        <span className="text-xs text-text-muted bg-surface px-2 py-1 rounded">SQL Queries</span>
                        <div className="w-0.5 h-6 bg-border"></div>
                    </div>

                    {/* DATABASE */}
                    <div className="px-6 py-3 bg-green-100 dark:bg-green-500/20 border border-green-300 dark:border-green-500/50 rounded-lg text-green-600 dark:text-green-300 w-full max-w-2xl">
                        <div className="font-bold text-center mb-2">🗄️ DATABASE LAYER (PostgreSQL)</div>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {["departments", "patients", "doctors", "appointments", "users"].map(t => (
                                <span key={t} className="px-2 py-1 bg-green-500/30 rounded text-xs">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Data Flow */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Activity className="text-primary" /> Request Data Flow
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {[
                        { step: "1", name: "USER", desc: "Browser", style: "bg-blue-500/20 border-blue-500/30 text-blue-600 dark:text-blue-400" },
                        { step: "2", name: "FRONTEND", desc: "HTML/JS", style: "bg-purple-500/20 border-purple-500/30 text-purple-600 dark:text-purple-400" },
                        { step: "3", name: "ROUTES", desc: "API Handlers", style: "bg-yellow-500/20 border-yellow-500/30 text-yellow-900 dark:text-yellow-400" },
                        { step: "4", name: "MODELS", desc: "Query Builder", style: "bg-orange-500/20 border-orange-500/30 text-orange-600 dark:text-orange-400" },
                        { step: "5", name: "DATABASE", desc: "PostgreSQL", style: "bg-green-500/20 border-green-500/30 text-green-600 dark:text-green-400" },
                    ].map((flow) => (
                        <div key={flow.step} className={`p-3 rounded-lg ${flow.style} border text-center`}>
                            <div className="font-bold text-lg">{flow.step}</div>
                            <div className="text-xs text-text-primary font-medium">{flow.name}</div>
                            <div className="text-xs text-text-tertiary">{flow.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Key Achievements */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Shield className="text-green-500" /> Key Achievements
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <p className="text-text-secondary text-sm">Added appointment overlap checks and a database uniqueness constraint; concurrent scheduling requires further validation.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <p className="text-text-secondary text-sm">Added role-checking middleware; route coverage and permissions require review.</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <p className="text-text-secondary text-sm">Implemented authentication with <strong className="text-text-primary">JWT tokens</strong> and password hashing.</p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <p className="text-text-secondary text-sm">Created RESTful API with proper <strong className="text-text-primary">CRUD operations</strong> for all entities</p>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <p className="text-text-secondary text-sm">Added <strong className="text-text-primary">rate limiting</strong> and security headers; production readiness requires review.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

// Features Tab
function FeaturesTab() {
    return (
        <div className="space-y-8">
            <section className="grid md:grid-cols-2 gap-6">
                {[
                    {
                        icon: Calendar,
                        title: "Appointment Management",
                        desc: "Schedule, view, update, and cancel patient appointments with automatic conflict detection.",
                        features: ["Conflict detection", "Status tracking", "Calendar view"]
                    },
                    {
                        icon: Users,
                        title: "Patient Records",
                        desc: "Add and manage patient information including name, phone, and email.",
                        features: ["Contact details", "Appointment records"]
                    },
                    {
                        icon: UserCheck,
                        title: "Doctor Profiles",
                        desc: "Manage doctor profiles and assign them to specialized departments.",
                        features: ["Specialization", "Availability", "Department mapping"]
                    },
                    {
                        icon: Building2,
                        title: "Department Organization",
                        desc: "Organize doctors by medical departments (Cardiology, Pediatrics, etc.).",
                        features: ["Department records", "Doctor assignments"]
                    }
                ].map((feature, idx) => (
                    <div key={idx} className="p-6 bg-card-bg border border-border rounded-xl hover:border-primary/30 transition-colors">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                            <feature.icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-bold text-text-primary mb-2">{feature.title}</h3>
                        <p className="text-text-tertiary text-sm mb-4">{feature.desc}</p>
                        <div className="flex flex-wrap gap-2">
                            {feature.features.map((f, i) => (
                                <span key={i} className="px-2 py-1 bg-card-bg rounded text-xs text-text-muted">{f}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </section>

            {/* Dashboard Preview */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <LayoutDashboard className="text-secondary" /> Admin Dashboard
                </h2>
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-xl text-center">
                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400 mb-1">Patients</div>
                        <div className="text-sm text-text-tertiary">Total Patients</div>
                    </div>
                    <div className="p-4 bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/30 rounded-xl text-center">
                        <div className="text-lg font-bold text-purple-600 dark:text-purple-400 mb-1">Doctors</div>
                        <div className="text-sm text-text-tertiary">Active Doctors</div>
                    </div>
                    <div className="p-4 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30 rounded-xl text-center">
                        <div className="text-lg font-bold text-green-600 dark:text-green-400 mb-1">Appointments</div>
                        <div className="text-sm text-text-tertiary">Today&apos;s Appointments</div>
                    </div>
                </div>
            </section>
        </div>
    );
}

// API Docs Tab
function APITab() {
    const endpoints = [
        { method: "GET", path: "/api/departments", desc: "Get all departments" },
        { method: "POST", path: "/api/departments", desc: "Create new department" },
        { method: "PUT", path: "/api/departments/:id", desc: "Update department details" },
        { method: "DELETE", path: "/api/departments/:id", desc: "Remove department" },
        { method: "GET", path: "/api/patients", desc: "Get all patients" },
        { method: "POST", path: "/api/patients", desc: "Register new patient" },
        { method: "GET", path: "/api/doctors", desc: "Get all doctors" },
        { method: "POST", path: "/api/doctors", desc: "Add new doctor" },
        { method: "GET", path: "/api/appointments", desc: "Get all appointments" },
        { method: "POST", path: "/api/appointments", desc: "Schedule appointment" },
        { method: "POST", path: "/api/auth/login", desc: "User authentication" },
        { method: "POST", path: "/api/auth/register", desc: "User registration" },
    ];

    return (
        <div className="space-y-8">
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Server className="text-primary" /> REST API Endpoints
                </h2>
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Reference table">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border">
                                <th className="text-left py-3 px-4 text-text-tertiary font-medium">Method</th>
                                <th className="text-left py-3 px-4 text-text-tertiary font-medium">Endpoint</th>
                                <th className="text-left py-3 px-4 text-text-tertiary font-medium">Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {endpoints.map((api, index) => (
                                <tr key={index} className="border-b border-border hover:bg-card-bg">
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 rounded text-xs font-mono font-bold ${api.method === "GET" ? "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-300" :
                                            api.method === "POST" ? "bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300" :
                                                api.method === "PUT" ? "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-900 dark:text-yellow-300" :
                                                    "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-300"
                                            }`}>
                                            {api.method}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 font-mono text-text-secondary">{api.path}</td>
                                    <td className="py-3 px-4 text-text-tertiary">{api.desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Example Request */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Terminal className="text-secondary" /> Example Request
                </h2>
                <div className="bg-section-alt p-4 rounded-lg font-mono text-sm text-text-secondary">
                    <div className="text-text-muted">{"// Schedule a new appointment"}</div>
                    <div className="text-blue-600 dark:text-blue-400">POST /api/appointments</div>
                    <div className="text-yellow-900 dark:text-yellow-400">Content-Type: application/json</div>
                    <div className="text-purple-600 dark:text-purple-400">Authorization: Bearer &lt;token&gt;</div>
                    <div className="mt-2 text-text-primary">{`{
  "patient_id": 123,
  "doctor_id": 45,
  "appointment_date": "2099-03-20",
  "appointment_time": "14:30",
  "duration_minutes": 30,
  "notes": "Regular checkup"
}`}</div>
                </div>
            </section>
        </div>
    );
}

// Database Tab
function DatabaseTab() {
    const tables = [
        { name: "departments", cols: ["id", "name"], purpose: "Hospital departments" },
        { name: "patients", cols: ["id", "full_name", "phone", "email", "created_at"], purpose: "Patient records" },
        { name: "doctors", cols: ["id", "full_name", "department_id", "phone", "email"], purpose: "Medical staff" },
        { name: "appointments", cols: ["id", "patient_id", "doctor_id", "appointment_date", "appointment_time", "duration_minutes", "status"], purpose: "Scheduling data" },
        { name: "users", cols: ["id", "full_name", "email", "password_hash", "role"], purpose: "Auth & Access" },
    ];

    return (
        <div className="space-y-8">
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Database className="text-secondary" /> PostgreSQL Schema
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tables.map((table, idx) => (
                        <div key={idx} className="p-4 bg-card-bg border border-border rounded-xl">
                            <div className="flex items-center gap-2 mb-2">
                                <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                <span className="font-mono text-primary font-semibold">{table.name}</span>
                            </div>
                            <p className="text-xs text-text-tertiary mb-3">{table.purpose}</p>
                            <div className="space-y-1">
                                {table.cols.map((col) => (
                                    <div key={col} className="text-xs text-text-muted font-mono pl-2 border-l border-border">
                                        {col}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

// Security Tab
function SecurityTab() {
    return (
        <div className="space-y-8">
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Shield className="text-green-600 dark:text-green-400" /> Security Implementation
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-6 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Lock className="w-6 h-6 text-green-600 dark:text-green-400" />
                            <h3 className="font-semibold text-text-primary">Authentication</h3>
                        </div>
                        <ul className="space-y-2 text-sm text-text-tertiary">
                            <li>• <strong>Bcrypt</strong> for password hashing (10 rounds)</li>
                            <li>• <strong>JWT</strong> (JSON Web Tokens) for stateless auth</li>
                            <li>• Expiring access tokens and issued refresh tokens</li>
                            <li>• Refresh workflow and deployment security require further review</li>
                        </ul>
                    </div>
                    <div className="p-6 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            <h3 className="font-semibold text-text-primary">Protection</h3>
                        </div>
                        <ul className="space-y-2 text-sm text-text-tertiary">
                            <li>• <strong>Helmet.js</strong> for security headers</li>
                            <li>• <strong>Rate Limiting</strong> (100 req/15min)</li>
                            <li>• <strong>CORS</strong> configuration</li>
                            <li>• Parameterized queries are used in reviewed routes; this is not a full injection audit</li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default function HospitalManagementCaseStudy() {
    const [activeTab, setActiveTab] = useState("overview");

    const renderTabContent = () => {
        switch (activeTab) {
            case "overview": return <OverviewTab />;
            case "features": return <FeaturesTab />;
            case "api": return <APITab />;
            case "database": return <DatabaseTab />;
            case "security": return <SecurityTab />;
            default: return <OverviewTab />;
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30">
            <Navbar />

            <article className="pt-32 pb-20 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <motion.div


                        transition={{ duration: 0.5 }}
                        className="mb-12"
                    >
                        <Link href="/#projects" className="inline-flex items-center text-text-tertiary hover:text-primary mb-6 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
                        </Link>

                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Hospital Management System</h1>
                        <p className="text-xl md:text-2xl text-secondary font-mono mb-6">Hospital Appointment Management</p>

                        <div className="flex flex-wrap gap-3 mb-8">
                            {techStack.map((tech) => (
                                <span key={tech} className="px-3 py-1 bg-card-bg border border-border rounded-full text-sm text-text-secondary">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Key Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            {keyStats.map((stat, idx) => (
                                <div key={idx} className="p-4 rounded-xl bg-card-bg border border-border text-center">
                                    <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                                    <div className="text-xs text-text-tertiary">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-4">
                            <a href="https://github.com/9046balaji/Hospital-Management-System" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-card-bg-hover hover:bg-black/5 dark:hover:bg-white/20 rounded-lg font-medium flex items-center gap-2 transition-colors">
                                <Github className="w-5 h-5" /> View Code
                            </a>
                        </div>

                        <ProjectStats slug="hospital-management" />
                    </motion.div>

                    {/* Tab Navigation */}
                    <div className="mb-8 overflow-x-auto">
                        <div className="flex gap-2 p-1 bg-card-bg rounded-xl min-w-max">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    aria-pressed={activeTab === tab.id}
                                    data-project-selector={tab.id}
                                    aria-controls="hospital-management-content"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                        ? "bg-primary text-white"
                                        : "text-text-tertiary hover:text-text-primary hover:bg-card-bg-hover"
                                        }`}
                                >
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tab Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            id="hospital-management-content"
                            data-project-panel={activeTab}


                            exit={{ opacity: 0, transition: { duration: 0.08 } }}
                            transition={{ duration: 0.16, ease: "easeOut" }}
                        >
                            {renderTabContent()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </article>

            <Footer />
        </main>
    );
}
