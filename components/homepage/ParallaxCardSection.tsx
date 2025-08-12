"use client";
import React, { useRef } from "react";

const cards = [
	{
		image:
			"https://images.unsplash.com/photo-1519491050282-cf00c82424b4?dpr=2&auto=compress,format&fit=crop&w=1199&h=798&q=80&cs=tinysrgb&crop=",
		title: "Worship",
		content: "Experience meaningful worship in our welcoming sanctuary every Sunday.",
	},
	{
		image:
			"https://images.unsplash.com/photo-1529390079861-591de354faf5?dpr=2&auto=compress,format&fit=crop&w=1199&h=799&q=80&cs=tinysrgb&crop=",
		title: "Community",
		content: "Build lasting relationships and find your place in our church family.",
	},
	{
		image:
			"https://images.unsplash.com/photo-1437603568260-1950d3ca6eab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
		title: "Prayer",
		content: "Join us in prayer and discover the power of faith in community.",
	},
	{
		image:
			"https://images.unsplash.com/photo-1559027615-cd4628902d4a?dpr=2&auto=compress,format&fit=crop&w=1199&h=811&q=80&cs=tinysrgb&crop=",
		title: "Service",
		content: "Make a difference in our community through acts of love and service.",
	},
];

function ParallaxCard({
	image,
	title,
	content,
}: {
	image: string;
	title: string;
	content: string;
}) {
	const cardRef = useRef<HTMLDivElement>(null);
	const [style, setStyle] = React.useState({});
	const [bgStyle, setBgStyle] = React.useState<React.CSSProperties>({
		backgroundImage: `url(${image})`,
		backgroundPosition: "50% 50%",
		transform: "scale(1)",
		opacity: 0.8,
	});

	function handleMouseMove(e: React.MouseEvent) {
		const card = cardRef.current;
		if (!card) return;
		const rect = card.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const px = x / rect.width;
		const py = y / rect.height;
		const rX = (px - 0.5) * 30;
		const rY = (py - 0.5) * -30;
		setStyle({
			transform: `rotateY(${rX}deg) rotateX(${rY}deg)`,
			transition: "transform 0.2s cubic-bezier(0.23, 1, 0.32, 1)",
		});
		setBgStyle({
			backgroundImage: `url(${image})`,
			// Center the background image better by using 50% as the base
			backgroundPosition: `${50 + (px - 0.5) * 10}% ${
				50 + (py - 0.5) * 10
			}%`,
			transform: `scale(1.05)`,
			opacity: 0.8,
			transition:
				"background-position 0.2s cubic-bezier(0.23, 1, 0.32, 1), transform 0.2s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s",
		});
	}

	function handleMouseLeave() {
		setStyle({
			transform: "rotateY(0deg) rotateX(0deg)",
			transition: "transform 0.6s cubic-bezier(0.445, 0.05, 0.55, 0.95)",
		});
		setBgStyle({
			backgroundImage: `url(${image})`,
			backgroundPosition: "50% 50%",
			transform: "scale(1)",
			opacity: 0.5,
			transition:
				"background-position 0.6s cubic-bezier(0.445, 0.05, 0.55, 0.95), transform 0.6s cubic-bezier(0.445, 0.05, 0.55, 0.95), opacity 0.5s",
		});
	}

	return (
		<div
			className="card-wrap"
			ref={cardRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			style={{
				perspective: 800,
				transformStyle: "preserve-3d",
				cursor: "pointer",
				margin: 10,
			}}
		>
			<div
				className="card"
				style={{
					position: "relative",
					width: 240,
					height: 320,
					backgroundColor: "#333",
					overflow: "hidden",
					borderRadius: 10,
					boxShadow:
						"rgba(0,0,0,0.66) 0 30px 60px 0, inset #333 0 0 0 5px, inset rgba(255,255,255,0.5) 0 0 0 6px",
					...style,
				}}
			>
				<div
					className="card-bg"
					style={{
						position: "absolute",
						top: -20,
						left: -20,
						width: "calc(100% + 40px)",
						height: "calc(100% + 40px)",
						backgroundRepeat: "no-repeat",
						backgroundPosition: "50% 50%",
						backgroundSize: "cover",
						pointerEvents: "none",
						...bgStyle,
					}}
				/>
				<div
					className="card-info"
					style={{
						padding: 20,
						position: "absolute",
						bottom: 0,
						color: "#fff",
						width: "100%",
						background:
							"linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 100%)",
					}}
				>
					<h1
						className="text-2xl font-bold mb-2"
						style={{ fontFamily: "Playfair Display, serif" }}
					>
						{title}
					</h1>
					<p className="text-base" style={{ lineHeight: 1.5 }}>
						{content}
					</p>
				</div>
			</div>
		</div>
	);
}

export function ParallaxCardSection() {
	return (
		<section className="py-16 bg-gradient-to-br from-background via-primary/5 to-primary/10">
			<h1 className="text-4xl font-bold text-center mb-4 text-foreground">
				Discover Your Faith Journey
			</h1>
			<p className="text-xl text-center mb-12 text-muted-foreground max-w-2xl mx-auto">
				Explore the many ways you can connect, grow, and serve in our church community
			</p>
			<div className="flex flex-wrap justify-center px-8">
				{cards.map((card) => (
					<ParallaxCard key={card.title} {...card} />
				))}
			</div>
		</section>
	);
}
