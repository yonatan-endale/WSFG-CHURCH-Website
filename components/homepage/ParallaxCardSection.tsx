"use client";
import React, { useRef } from "react";

const cards = [
	{
		image:
			"https://images.unsplash.com/photo-1479660656269-197ebb83b540?dpr=2&auto=compress,format&fit=crop&w=1199&h=798&q=80&cs=tinysrgb&crop=",
		title: "Canyons",
		content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
	},
	{
		image:
			"https://images.unsplash.com/photo-1479659929431-4342107adfc1?dpr=2&auto=compress,format&fit=crop&w=1199&h=799&q=80&cs=tinysrgb&crop=",
		title: "Beaches",
		content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
	},
	{
		image:
			"https://images.unsplash.com/photo-1479644025832-60dabb8be2a1?dpr=2&auto=compress,format&fit=crop&w=1199&h=799&q=80&cs=tinysrgb&crop=",
		title: "Trees",
		content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
	},
	{
		image:
			"https://images.unsplash.com/photo-1479621051492-5a6f9bd9e51a?dpr=2&auto=compress,format&fit=crop&w=1199&h=811&q=80&cs=tinysrgb&crop=",
		title: "Lakes",
		content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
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
	const [bgStyle, setBgStyle] = React.useState({});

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
						width: "100%",
						height: "100%",
						padding: 20,
						backgroundRepeat: "no-repeat",
						backgroundPosition: "center",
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
		<section className="py-16 bg-[#BCAAA4]">
			<h1 className="text-2xl font-bold text-center mb-8 text-[#5D4037]">
				Hover over the cards
			</h1>
			<div className="flex flex-wrap justify-center px-8">
				{cards.map((card) => (
					<ParallaxCard key={card.title} {...card} />
				))}
			</div>
		</section>
	);
}
