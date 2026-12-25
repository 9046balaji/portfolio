"use client";

import { useEffect, useRef } from "react";

const mouseDistance = 200;
class Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;

    constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
    }

    update(width: number, height: number, mouse: {x: number; y: number}) {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0 && distance < mouseDistance) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouseDistance - distance) / mouseDistance;
            const directionX = forceDirectionX * force * 0.5;
            const directionY = forceDirectionY * force * 0.5;
            this.vx -= directionX;
            this.vy -= directionY;
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        if (!ctx) return;
        ctx.fillStyle = "rgba(37, 99, 235, 0.5)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

export default function NeuralBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const particles: Particle[] = [];
        const particleCount = Math.min(Math.floor(window.innerWidth / 16), 65);
        const connectionDistance = 150;


        const mouse = { x: 0, y: 0 };
        let animationFrameId: number;  // ← store ID for cleanup
        let lastDraw = 0;

        const init = () => {
            particles.length = 0;
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle(width, height));
            }
        };

        const animate = (time: number) => {
            if (!ctx) return;
            if (time - lastDraw < 33) {
                animationFrameId = requestAnimationFrame(animate);
                return;
            }
            lastDraw = time;
            ctx.clearRect(0, 0, width, height);

            particles.forEach((particle) => {
                particle.update(width, height, mouse);
                particle.draw(ctx);
            });

            // Draw connections — j = i + 1 to avoid self-comparison
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distanceSquared = dx * dx + dy * dy;

                    if (distanceSquared < connectionDistance * connectionDistance) {
                        const distance = Math.sqrt(distanceSquared);
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(37, 99, 235, ${1 - distance / connectionDistance})`;
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(animate);  // ← store the ID
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init();
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);

        init();
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;
        const update = () => {
            cancelAnimationFrame(animationFrameId);
            if (visible && !motion.matches && !document.hidden && document.documentElement.dataset.portfolioWelcome !== "active") animationFrameId = requestAnimationFrame(animate);
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        });
        observer.observe(canvas);
        motion.addEventListener("change", update);
        document.addEventListener("visibilitychange", update);
        window.addEventListener("portfolio-welcome-visibility", update);

        return () => {
            observer.disconnect();
            motion.removeEventListener("change", update);
            document.removeEventListener("visibilitychange", update);
            window.removeEventListener("portfolio-welcome-visibility", update);
            cancelAnimationFrame(animationFrameId);  // ← cancel on unmount
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none"
        />
    );
}
