"use client";

import { useEffect, useRef } from "react";

export default function AnimatedCursor() {
	const dotRef = useRef<HTMLDivElement | null>(null);
	const trailRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		let rafId = 0;
		let targetX = 0;
		let targetY = 0;
		let trailX = 0;
		let trailY = 0;

		const handleMove = (e: MouseEvent) => {
			// Use clientX/clientY for page-relative positioning
			targetX = e.clientX;
			targetY = e.clientY;
			if (dotRef.current) {
				dotRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`;
			}
		};

		const animate = () => {
			// Lerp for smooth trailing effect
			trailX += (targetX - trailX) * 0.12;
			trailY += (targetY - trailY) * 0.12;
			if (trailRef.current) {
				trailRef.current.style.transform = `translate(${trailX}px, ${trailY}px)`;
			}
			rafId = requestAnimationFrame(animate);
		};

		if (typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches) {
			window.addEventListener("mousemove", handleMove);
			rafId = requestAnimationFrame(animate);
		}

		return () => {
			window.removeEventListener("mousemove", handleMove);
			cancelAnimationFrame(rafId);
		};
	}, []);

	return (
		<div className="pointer-events-none fixed inset-0 z-[100] mix-blend-screen">
			{/* small core */}
			<div
				ref={dotRef}
				className="fixed -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white/70 shadow-[0_0_20px_rgba(255,255,255,0.6)]"
			/>
			{/* blurred glow trail */}
			<div
				ref={trailRef}
				className="fixed -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full blur-2xl opacity-40"
				style={{
					background:
						"radial-gradient(closest-side, rgba(255,255,255,0.8), rgba(255,255,255,0))",
				}}
			/>
		</div>
	);
}


