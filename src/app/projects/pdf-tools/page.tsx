"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowLeft, Github, FileText, Server, Lock, Zap, Cpu, FolderTree,
    Settings, RefreshCw, Split, Merge, RotateCw, Image, FileKey, Scissors,
    Download, Upload, Shield, Eye, Terminal, Globe, Code, CheckCircle
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectStats from "@/components/ProjectStats";

const tabs = [
    { id: "overview", label: "Overview", icon: FileText },
    { id: "features", label: "Features", icon: Zap },
    { id: "api", label: "API Docs", icon: Code },
    { id: "architecture", label: "Architecture", icon: FolderTree },
    { id: "config", label: "Configuration", icon: Settings },
];

const keyStats = [
    { value: "PDF", label: "Document operations", icon: FileText },
    { value: "1GB", label: "Default Flask upload limit", icon: Upload },
    { value: "Files", label: "Conversion outputs", icon: Download },
    { value: "OCR", label: "Text Recognition", icon: Eye },
];

const techStack = ["Python 3.10+", "Flask", "FastAPI", "PostgreSQL", "Celery", "Redis", "Tesseract OCR", "PyMuPDF"];

// Overview Tab
function OverviewTab() {
    return (
        <div className="space-y-8">
            {/* The Challenge */}
            <section className="prose dark:prose-invert max-w-none">
                <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-2">
                    <FileText className="text-primary" /> The Challenge
                </h2>
                <p className="text-text-secondary leading-relaxed text-lg">
                    Large PDF operations can take time. The Flask configuration sets a default 1 GB upload limit; actual capacity depends on deployment and has not been benchmarked here.
                    Traditional PDF tools lack proper security for sensitive documents and don&apos;t scale well
                    for enterprise use. I needed to build a system that could handle heavy compute loads
                    while providing real-time progress updates.
                </p>
            </section>

            {/* What It Does */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Zap className="text-secondary" /> What PDF Tools Does
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        { icon: RefreshCw, title: "Convert PDFs", desc: "To/from Word, Excel, PowerPoint, HTML, Images" },
                        { icon: Merge, title: "Merge PDFs", desc: "Combine multiple PDFs into one document" },
                        { icon: Split, title: "Split PDF", desc: "Separate into individual pages or ranges" },
                        { icon: Download, title: "Compress PDF", desc: "Reduce file size while maintaining quality" },
                        { icon: Lock, title: "Password Protection", desc: "Add open/edit passwords with AES-256" },
                        { icon: Image, title: "Add Watermarks", desc: "Text or image watermarks on documents" },
                    ].map((item, idx) => (
                        <div key={idx} className="p-4 bg-card-bg rounded-xl border border-border">
                            <item.icon className="w-6 h-6 text-primary mb-2" />
                            <h3 className="font-semibold text-text-primary mb-1">{item.title}</h3>
                            <p className="text-sm text-text-tertiary">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Async Architecture */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Server className="text-secondary" /> Async Processing Architecture
                </h2>

                <div>
                    <ol aria-label="Asynchronous processing flow" className="grid grid-cols-1 sm:grid-cols-5 gap-4 font-mono text-sm">
                        {[
                            { emoji: "🌐", label: "Browser", sub: "Upload", boxStyle: "bg-blue-500/20 border-blue-500/50", subStyle: "text-blue-600 dark:text-blue-300" },
                            { emoji: "⚡", label: "FastAPI", sub: "REST API", boxStyle: "bg-purple-500/20 border-purple-500/50", subStyle: "text-purple-600 dark:text-purple-300" },
                            { emoji: "📬", label: "Redis", sub: "Task Queue", boxStyle: "bg-red-500/20 border-red-500/50", subStyle: "text-red-600 dark:text-red-300" },
                            { emoji: "🔄", label: "Celery", sub: "Workers", boxStyle: "bg-green-500/20 border-green-500/50", subStyle: "text-green-600 dark:text-green-300" },
                            { emoji: "🗄️", label: "PostgreSQL", sub: "Storage", boxStyle: "bg-teal-500/20 border-teal-500/50", subStyle: "text-teal-600 dark:text-teal-300" },
                        ].map((item, idx) => (
                            <li key={idx} className="flex flex-col items-center gap-2">
                                <div className="text-center">
                                    <div className={`w-20 h-20 rounded-lg ${item.boxStyle} border flex items-center justify-center mb-2`}>
                                        <span className="text-2xl">{item.emoji}</span>
                                    </div>
                                    <div className="text-xs text-text-tertiary">{item.label}</div>
                                    <div className={`text-xs ${item.subStyle}`}>{item.sub}</div>
                                </div>
                                <span className="text-xs text-text-tertiary">Step {idx + 1}</span>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="mt-6 text-center text-text-tertiary text-sm">
                    Task status can be checked through the <strong className="text-primary">API</strong>
                </div>
            </section>

            {/* Key Achievements */}
            <section className="grid md:grid-cols-2 gap-6">
                <div className="bg-card-bg border border-border rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Zap className="w-8 h-8 text-primary" />
                        <h3 className="text-lg font-bold text-text-primary">Performance</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-text-tertiary">
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span>Default Flask upload limit: <strong className="text-text-primary">1GB</strong> (deployment-dependent)</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span>Async processing with <strong className="text-text-primary">Celery + Redis</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span>Task status via <strong className="text-text-primary">API polling</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span>Batch processing for multiple files</span>
                        </li>
                    </ul>
                </div>

                <div className="bg-card-bg border border-border rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Lock className="w-8 h-8 text-secondary" />
                        <h3 className="text-lg font-bold text-text-primary">Security</h3>
                    </div>
                    <ul className="space-y-2 text-sm text-text-tertiary">
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span><strong className="text-text-primary">AES-256</strong> encryption</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span>Password protection for PDFs</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span>JWT authentication</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                            <span>Rate limiting protection</span>
                        </li>
                    </ul>
                </div>
            </section>
        </div>
    );
}

// Features Tab
function FeaturesTab() {
    return (
        <div className="space-y-8">
            {/* Conversion Features */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <RefreshCw className="text-blue-600 dark:text-blue-400" /> PDF Conversion
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-lg font-semibold text-primary mb-3">From PDF To</h3>
                        <div className="space-y-2">
                            {["Word (DOCX)", "Excel (XLSX)", "PowerPoint (PPTX)", "HTML", "Images (PNG, JPG)", "Plain Text"].map((format) => (
                                <div key={format} className="flex items-center gap-2 text-text-secondary">
                                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                                    <span>{format}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-primary mb-3">To PDF From</h3>
                        <div className="space-y-2">
                            {["Word (DOCX)", "Excel (XLSX)", "PowerPoint (PPTX)", "HTML", "Images", "Jupyter Notebooks"].map((format) => (
                                <div key={format} className="flex items-center gap-2 text-text-secondary">
                                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                                    <span>{format}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Editing Features */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Scissors className="text-purple-600 dark:text-purple-400" /> PDF Editing & Processing
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { icon: Merge, name: "Merge PDFs", desc: "Combine multiple PDFs into one" },
                        { icon: Split, name: "Split PDF", desc: "Separate into individual pages" },
                        { icon: Download, name: "Compress PDF", desc: "Reduce file size" },
                        { icon: FileText, name: "Extract Pages", desc: "Pull out specific pages" },
                        { icon: RotateCw, name: "Rotate Pages", desc: "Rotate 90°, 180°, 270°" },
                        { icon: FileText, name: "Extract Text", desc: "Get all text content" },
                        { icon: Image, name: "Extract Images", desc: "Save all images" },
                        { icon: Settings, name: "Repair PDF", desc: "Fix corrupted files" },
                    ].map((feature) => (
                        <div key={feature.name} className="p-4 bg-card-bg rounded-lg border border-border">
                            <feature.icon className="w-5 h-5 text-purple-600 dark:text-purple-400 mb-2" />
                            <h3 className="font-semibold text-text-primary text-sm mb-1">{feature.name}</h3>
                            <p className="text-xs text-text-tertiary">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Security Features */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Lock className="text-red-600 dark:text-red-400" /> PDF Security
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        { icon: FileKey, name: "Password Protection", desc: "Add open/edit passwords" },
                        { icon: Lock, name: "Remove Password", desc: "Unlock protected PDFs" },
                        { icon: Image, name: "Watermarks", desc: "Add text or image watermarks" },
                        { icon: FileText, name: "Signature Stamps", desc: "Add a visible signature stamp; this does not establish cryptographic signing" },
                        { icon: Shield, name: "AES-256 Encryption", desc: "Secure PDFs with encryption" },
                    ].map((feature) => (
                        <div key={feature.name} className="p-4 bg-red-50 dark:bg-red-500/10 rounded-lg border border-red-200 dark:border-red-500/30">
                            <feature.icon className="w-5 h-5 text-red-600 dark:text-red-400 mb-2" />
                            <h3 className="font-semibold text-text-primary text-sm mb-1">{feature.name}</h3>
                            <p className="text-xs text-text-tertiary">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* OCR & Advanced */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Eye className="text-teal-600 dark:text-teal-400" /> OCR & Advanced Features
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        { icon: Eye, name: "OCR (Optical Character Recognition)", desc: "Extract text from scanned documents using Tesseract" },
                        { icon: RefreshCw, name: "Batch Processing", desc: "Process multiple files at once" },
                        { icon: Zap, name: "Progress Tracking", desc: "Monitor conversion progress in real-time" },
                        { icon: Server, name: "Background Tasks", desc: "Long operations run asynchronously with Celery" },
                    ].map((feature) => (
                        <div key={feature.name} className="p-4 bg-teal-50 dark:bg-teal-500/10 rounded-lg border border-teal-200 dark:border-teal-500/30">
                            <div className="flex items-center gap-3">
                                <feature.icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                                <div>
                                    <h3 className="font-semibold text-text-primary">{feature.name}</h3>
                                    <p className="text-sm text-text-tertiary">{feature.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

// API Docs Tab
function APITab() {
    const conversionEndpoints = [
        { method: "POST", endpoint: "/convert/office/pdf", desc: "Convert an Office document to PDF" },
        { method: "POST", endpoint: "/convert/notebook/pdf", desc: "Convert a notebook to PDF" },
        { method: "POST", endpoint: "/convert/notebook/docx", desc: "Convert a notebook to DOCX" },
        { method: "POST", endpoint: "/convert/pdf/pptx", desc: "Convert PDF to PowerPoint" },
        { method: "POST", endpoint: "/convert/html/pdf", desc: "Convert HTML to PDF" },
    ];

    const processingEndpoints = [
        { method: "POST", endpoint: "/api/async-merge", desc: "Queue a PDF merge" },
        { method: "POST", endpoint: "/api/async-split", desc: "Queue a PDF split" },
        { method: "POST", endpoint: "/api/async-compress", desc: "Queue PDF compression" },
        { method: "POST", endpoint: "/api/async-rotate", desc: "Queue PDF rotation" },
        { method: "POST", endpoint: "/api/async-extract-text", desc: "Queue text extraction" },
        { method: "POST", endpoint: "/api/async-extract-pages", desc: "Queue page extraction" },
    ];

    const securityEndpoints = [
        { method: "POST", endpoint: "/api/async-protect", desc: "Queue password protection" },
        { method: "POST", endpoint: "/api/async-unlock", desc: "Queue PDF unlocking" },
        { method: "POST", endpoint: "/api/async-watermark", desc: "Queue a watermark" },
    ];

    const taskEndpoints = [
        { method: "GET", endpoint: "/tasks/{task_id}", desc: "Get task status" },
        { method: "GET", endpoint: "/tasks/{task_id}/result", desc: "Get task result" },
        { method: "GET", endpoint: "/health", desc: "Health check" },
    ];

    const renderEndpointTable = (endpoints: typeof conversionEndpoints, title: string) => (
        <div className="mb-6">
            <h3 className="text-lg font-semibold text-primary mb-3">{title}</h3>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="API reference table">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="text-left py-2 px-3 text-text-tertiary font-medium">Method</th>
                            <th className="text-left py-2 px-3 text-text-tertiary font-medium">Endpoint</th>
                            <th className="text-left py-2 px-3 text-text-tertiary font-medium">Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        {endpoints.map((api, idx) => (
                            <tr key={idx} className="border-b border-border hover:bg-card-bg">
                                <td className="py-2 px-3">
                                    <span className={`px-2 py-0.5 rounded text-xs font-mono ${api.method === "GET" ? "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-300" :
                                            api.method === "POST" ? "bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300" :
                                                "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-900 dark:text-yellow-300"
                                        }`}>
                                        {api.method}
                                    </span>
                                </td>
                                <td className="py-2 px-3 font-mono text-text-secondary text-xs">{api.endpoint}</td>
                                <td className="py-2 px-3 text-text-tertiary">{api.desc}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Interactive Docs */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Globe className="text-primary" /> Interactive API Documentation
                </h2>
                <p className="text-text-tertiary mb-4">
                    When the FastAPI service is running with the default configuration, its interactive documentation is available on port 8000. The Flask endpoints below belong to the separate Flask service and require authentication.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-lg">
                        <h3 className="font-semibold text-blue-600 dark:text-blue-300 mb-1">Swagger UI</h3>
                        <code className="text-xs text-text-tertiary">http://localhost:8000/docs</code>
                    </div>
                    <div className="p-4 bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/30 rounded-lg">
                        <h3 className="font-semibold text-purple-600 dark:text-purple-300 mb-1">ReDoc</h3>
                        <code className="text-xs text-text-tertiary">http://localhost:8000/redoc</code>
                    </div>
                    <div className="p-4 bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/30 rounded-lg">
                        <h3 className="font-semibold text-teal-600 dark:text-teal-300 mb-1">OpenAPI JSON</h3>
                        <code className="text-xs text-text-tertiary">http://localhost:8000/openapi.json</code>
                    </div>
                </div>
            </section>

            {/* Endpoint Tables */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Code className="text-secondary" /> API Endpoints
                </h2>
                {renderEndpointTable(conversionEndpoints, "FastAPI Conversion Endpoints")}
                {renderEndpointTable(processingEndpoints, "Flask Processing Endpoints")}
                {renderEndpointTable(securityEndpoints, "Flask Protection Endpoints")}
                {renderEndpointTable(taskEndpoints, "FastAPI Task Management")}
            </section>

            {/* Example Usage */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Terminal className="text-orange-600 dark:text-orange-400" /> Example Usage
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-sm font-semibold text-primary mb-2">Convert PDF to PowerPoint (FastAPI)</h3>
                        <div className="bg-section-alt p-4 rounded-lg font-mono text-xs text-text-secondary overflow-x-auto" tabIndex={0} role="region" aria-label="Command example">
                            <div className="text-green-600 dark:text-green-400">curl -X POST http://localhost:8000/convert/pdf/pptx \</div>
                            <div className="pl-4">-F &quot;file=@document.pdf&quot; \</div>
                            <div className="pl-4">-H &quot;Content-Type: multipart/form-data&quot;</div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-primary mb-2">Check a Task (FastAPI)</h3>
                        <div className="bg-section-alt p-4 rounded-lg font-mono text-xs text-text-secondary overflow-x-auto" tabIndex={0} role="region" aria-label="Command example">
                            <div className="text-green-600 dark:text-green-400">curl http://localhost:8000/tasks/TASK_ID</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Response Format */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6">Response Format</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2">Success Response</h3>
                        <div className="bg-section-alt p-4 rounded-lg font-mono text-xs text-text-secondary">
                            <pre tabIndex={0} aria-label="Example response">{`{
  "task_id": "conv_abc123",
  "status": "queued",
  "message": "Conversion queued",
  "download_url": null,
  "estimated_wait_seconds": 130
}`}</pre>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">Error Response</h3>
                        <div className="bg-section-alt p-4 rounded-lg font-mono text-xs text-text-secondary">
                            <pre tabIndex={0} aria-label="Example response">{`{
  "error": "Service temporarily unavailable",
  "error_code": "SERVICE_UNAVAILABLE",
  "details": null,
  "retry_after_seconds": 60
}`}</pre>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

// Architecture Tab
function ArchitectureTab() {
    return (
        <div className="space-y-8">
            {/* System Architecture Flow */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <FolderTree className="text-primary" /> System Architecture Flow
                </h2>
                <p className="text-text-tertiary mb-6">
                    A dual-interface architecture with Flask web UI and FastAPI REST endpoints, 
                    backed by Celery workers for async processing and PostgreSQL for persistence.
                </p>

                {/* Flow Diagram */}
                <div className="flex flex-col items-center space-y-4 font-mono text-sm">
                    {/* CLIENTS */}
                    <div className="px-6 py-3 bg-card-bg-hover rounded-lg text-text-primary">CLIENTS (Browser / API)</div>
                    <div className="w-0.5 h-6 bg-border"></div>

                    {/* Dual Interface */}
                    <div className="grid grid-cols-2 gap-8 w-full max-w-2xl">
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-blue-500"></div>
                            <div className="px-4 py-3 bg-blue-100 dark:bg-blue-500/20 border border-blue-300 dark:border-blue-500/50 rounded-lg text-blue-600 dark:text-blue-300 text-center w-full">
                                <div className="font-bold mb-1">🌐 Flask App</div>
                                <div className="text-xs text-text-tertiary">Web UI</div>
                                <div className="text-xs text-text-tertiary">HTML Templates</div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-purple-500"></div>
                            <div className="px-4 py-3 bg-purple-100 dark:bg-purple-500/20 border border-purple-300 dark:border-purple-500/50 rounded-lg text-purple-600 dark:text-purple-300 text-center w-full">
                                <div className="font-bold mb-1">⚡ FastAPI</div>
                                <div className="text-xs text-text-tertiary">REST API</div>
                                <div className="text-xs text-text-tertiary">Swagger Docs</div>
                            </div>
                        </div>
                    </div>

                    <div className="w-0.5 h-6 bg-border"></div>

                    {/* Feature Manager */}
                    <div className="px-6 py-3 bg-teal-100 dark:bg-teal-500/20 border border-teal-300 dark:border-teal-500/50 rounded-lg text-teal-600 dark:text-teal-300 w-full max-w-2xl text-center">
                        <div className="font-bold">🎯 FEATURE MANAGER (Blueprints)</div>
                        <div className="text-xs text-text-tertiary mt-1">Routes organized into modular blueprints</div>
                    </div>

                    {/* Branches */}
                    <div className="grid grid-cols-3 gap-4 w-full max-w-2xl">
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-orange-500"></div>
                            <div className="px-3 py-2 bg-orange-100 dark:bg-orange-500/20 border border-orange-300 dark:border-orange-500/50 rounded-lg text-orange-600 dark:text-orange-300 text-xs text-center">
                                PDF Processing<br />Features
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-green-500"></div>
                            <div className="px-3 py-2 bg-green-100 dark:bg-green-500/20 border border-green-300 dark:border-green-500/50 rounded-lg text-green-600 dark:text-green-300 text-xs text-center">
                                Auth & User<br />Features
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-cyan-500"></div>
                            <div className="px-3 py-2 bg-cyan-100 dark:bg-cyan-500/20 border border-cyan-300 dark:border-cyan-500/50 rounded-lg text-cyan-600 dark:text-cyan-300 text-xs text-center">
                                File Management<br />Features
                            </div>
                        </div>
                    </div>

                    <div className="w-0.5 h-6 bg-border"></div>

                    {/* PDF Processor */}
                    <div className="px-6 py-3 bg-yellow-100 dark:bg-yellow-500/20 border border-yellow-500/50 rounded-lg text-yellow-900 dark:text-yellow-300 w-full max-w-2xl">
                        <div className="font-bold text-center mb-2">📄 PDF PROCESSOR (Mixin Classes)</div>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {["Edit (merge/split)", "Security (encrypt)", "Transform (rotate)", "Convert (formats)", "OCR (Tesseract)"].map(m => (
                                <span key={m} className="px-2 py-1 bg-yellow-500/30 rounded text-xs">{m}</span>
                            ))}
                        </div>
                    </div>

                    <div className="w-0.5 h-6 bg-border"></div>

                    {/* Data Layer */}
                    <div className="grid grid-cols-3 gap-4 w-full max-w-2xl">
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-red-500"></div>
                            <div className="px-4 py-3 bg-red-100 dark:bg-red-500/20 border border-red-300 dark:border-red-500/50 rounded-lg text-red-600 dark:text-red-300 text-center w-full">
                                <div className="font-bold mb-1">🔄 Celery + Redis</div>
                                <div className="text-xs text-text-tertiary">Async Tasks</div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-blue-500"></div>
                            <div className="px-4 py-3 bg-blue-100 dark:bg-blue-500/20 border border-blue-300 dark:border-blue-500/50 rounded-lg text-blue-600 dark:text-blue-300 text-center w-full">
                                <div className="font-bold mb-1">🗄️ PostgreSQL</div>
                                <div className="text-xs text-text-tertiary">User Data</div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-green-500"></div>
                            <div className="px-4 py-3 bg-green-100 dark:bg-green-500/20 border border-green-300 dark:border-green-500/50 rounded-lg text-green-600 dark:text-green-300 text-center w-full">
                                <div className="font-bold mb-1">📁 File System</div>
                                <div className="text-xs text-text-tertiary">PDF Storage</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Processing Modules */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Cpu className="text-secondary" /> PDF Processing Modules
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { name: "pdf_convert", desc: "Format Conversions", style: "bg-blue-500/10 border-blue-500/30" },
                        { name: "pdf_edit", desc: "Merge, Split, Extract", style: "bg-purple-500/10 border-purple-500/30" },
                        { name: "pdf_transform", desc: "Rotate, Compress", style: "bg-green-500/10 border-green-500/30" },
                        { name: "pdf_security", desc: "Passwords, Watermarks", style: "bg-orange-500/10 border-orange-500/30" },
                        { name: "pdf_validation", desc: "File Validation", style: "bg-red-500/10 border-red-500/30" },
                        { name: "pdf_repair", desc: "Fix Corrupted Files", style: "bg-teal-500/10 border-teal-500/30" },
                        { name: "pdf_ocr", desc: "Text Recognition", style: "bg-pink-500/10 border-pink-500/30" },
                        { name: "pdf_compare", desc: "Diff Two PDFs", style: "bg-cyan-500/10 border-cyan-500/30" },
                    ].map((module) => (
                        <div key={module.name} className={`p-4 rounded-xl ${module.style} border`}>
                            <div className="font-mono text-sm text-text-primary font-semibold mb-1">{module.name}</div>
                            <div className="text-xs text-text-tertiary">{module.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Async Processing Flow */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <RefreshCw className="text-red-600 dark:text-red-400" /> Async Processing Flow
                </h2>
                <div className="grid grid-cols-5 gap-3">
                    {[
                        { step: "1", name: "UPLOAD", desc: "File Received", style: "bg-blue-500/20 border-blue-500/30 text-blue-600 dark:text-blue-400" },
                        { step: "2", name: "QUEUE", desc: "Redis Task", style: "bg-red-500/20 border-red-500/30 text-red-600 dark:text-red-400" },
                        { step: "3", name: "PROCESS", desc: "Celery Worker", style: "bg-yellow-500/20 border-yellow-500/30 text-yellow-900 dark:text-yellow-400" },
                        { step: "4", name: "STORE", desc: "Save Output", style: "bg-green-500/20 border-green-500/30 text-green-600 dark:text-green-400" },
                        { step: "5", name: "STATUS", desc: "API polling", style: "bg-purple-500/20 border-purple-500/30 text-purple-600 dark:text-purple-400" },
                    ].map((flow) => (
                        <div key={flow.step} className={`p-3 rounded-lg ${flow.style} border text-center`}>
                            <div className="font-bold text-lg">{flow.step}</div>
                            <div className="text-xs text-text-primary font-medium">{flow.name}</div>
                            <div className="text-xs text-text-tertiary">{flow.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tech Stack Details */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Cpu className="text-secondary" /> Technology Stack
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        { category: "Backend", items: ["Python 3.10+", "Flask", "FastAPI"] },
                        { category: "Database", items: ["PostgreSQL", "SQLAlchemy"] },
                        { category: "Task Queue", items: ["Celery", "Redis"] },
                        { category: "PDF Processing", items: ["PyMuPDF", "pypdf", "pikepdf", "reportlab"] },
                        { category: "Conversion", items: ["pdf2docx", "python-docx", "python-pptx", "openpyxl"] },
                        { category: "OCR", items: ["Tesseract", "ocrmypdf"] },
                    ].map((stack) => (
                        <div key={stack.category} className="p-4 bg-card-bg rounded-lg border border-border">
                            <h3 className="font-semibold text-primary mb-2">{stack.category}</h3>
                            <div className="flex flex-wrap gap-1">
                                {stack.items.map((item) => (
                                    <span key={item} className="px-2 py-0.5 bg-card-bg-hover rounded text-xs text-text-secondary">{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

// Configuration Tab
function ConfigTab() {
    return (
        <div className="space-y-8">
            {/* Environment Variables */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Settings className="text-primary" /> Environment Variables
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-3">Required Settings</h3>
                        <div className="bg-section-alt p-4 rounded-lg font-mono text-xs text-text-secondary">
                            <div className="text-text-muted"># Security - CHANGE IN PRODUCTION!</div>
                            <div>SECRET_KEY=your-secret-key</div>
                            <div className="mt-2 text-text-muted"># Database Connection</div>
                            <div>DB_HOST=localhost</div>
                            <div>DB_PORT=5432</div>
                            <div>DB_USER=postgres</div>
                            <div>DB_PASSWORD=your_password</div>
                            <div>DB_NAME=pdf_tools</div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-3">Optional Settings</h3>
                        <div className="bg-section-alt p-4 rounded-lg font-mono text-xs text-text-secondary">
                            <div className="text-text-muted"># Application Mode</div>
                            <div>FLASK_ENV=development</div>
                            <div>FLASK_DEBUG=1</div>
                            <div className="mt-2 text-text-muted"># File Handling</div>
                            <div>UPLOAD_FOLDER=uploads</div>
                            <div>MAX_CONTENT_LENGTH=1073741824</div>
                            <div className="mt-2 text-text-muted"># Redis</div>
                            <div>REDIS_URL=redis://localhost:6379/0</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Start */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <Terminal className="text-secondary" /> Quick Start (5 Minutes)
                </h2>
                <div className="space-y-4">
                    {[
                        { step: 1, title: "Clone & Setup", cmd: "git clone https://github.com/9046balaji/Pdf-Tools.git && cd Pdf-Tools" },
                        { step: 2, title: "Virtual Environment", cmd: "python -m venv venv && venv\\Scripts\\activate" },
                        { step: 3, title: "Install Dependencies", cmd: "pip install -r requirements.txt" },
                        { step: 4, title: "Create .env file", cmd: "Copy settings from Required Settings above" },
                        { step: 5, title: "Run Application", cmd: "python run.py" },
                    ].map((item) => (
                        <div key={item.step} className="flex items-start gap-4">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                <span className="text-primary font-bold text-sm">{item.step}</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-text-primary mb-1">{item.title}</h3>
                                <code className="text-xs text-text-tertiary bg-surface/50 px-2 py-1 rounded">{item.cmd}</code>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* System Requirements */}
            <section className="bg-card-bg border border-border rounded-2xl p-4 sm:p-8">
                <h2 className="text-2xl font-bold text-text-primary mb-6">System Requirements</h2>
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="API reference table">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border">
                                <th className="text-left py-2 px-4 text-text-tertiary">Component</th>
                                <th className="text-left py-2 px-4 text-text-tertiary">Minimum</th>
                                <th className="text-left py-2 px-4 text-text-tertiary">Recommended</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { component: "Python", min: "3.10", rec: "3.11+" },
                                { component: "PostgreSQL", min: "13", rec: "15+" },
                                { component: "RAM", min: "2 GB", rec: "4 GB+" },
                                { component: "Disk Space", min: "500 MB", rec: "2 GB+" },
                            ].map((row) => (
                                <tr key={row.component} className="border-b border-border">
                                    <td className="py-2 px-4 text-text-primary font-medium">{row.component}</td>
                                    <td className="py-2 px-4 text-text-tertiary">{row.min}</td>
                                    <td className="py-2 px-4 text-green-600 dark:text-green-400">{row.rec}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default function PDFToolsCaseStudy() {
    const [activeTab, setActiveTab] = useState("overview");

    const renderTabContent = () => {
        switch (activeTab) {
            case "overview": return <OverviewTab />;
            case "features": return <FeaturesTab />;
            case "api": return <APITab />;
            case "architecture": return <ArchitectureTab />;
            case "config": return <ConfigTab />;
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

                        <h1 className="text-4xl md:text-6xl font-bold mb-4">PDF Tools</h1>
                        <p className="text-xl md:text-2xl text-secondary font-mono mb-6">Document Processing Tools</p>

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
                            <a href="https://github.com/9046balaji/Pdf-Tools" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-card-bg-hover hover:bg-black/5 dark:hover:bg-white/20 rounded-lg font-medium flex items-center gap-2 transition-colors">
                                <Github className="w-5 h-5" /> View Code
                            </a>
                        </div>

                        <ProjectStats slug="pdf-tools" />
                    </motion.div>

                    {/* Tab Navigation */}
                    <div className="mb-8 overflow-x-auto">
                        <div className="flex gap-2 p-1 bg-card-bg rounded-xl min-w-max">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    aria-pressed={activeTab === tab.id}
                                    data-project-selector={tab.id}
                                    aria-controls="pdf-tools-content"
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
                            id="pdf-tools-content"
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
