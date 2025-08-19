"use client";

import Image from "next/image";
import type React from "react";
import { motion } from "framer-motion";
import HeroImgDark from "@/assets/imgs/new-hero-dark.png";
import HeroImgLight from "@/assets/imgs/new-hero-light.png";
import { GeminiIcon } from "@/components/common/icons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TECH_STACK } from "../utils/constants";
import { HeroPattern } from "./background-pattern";

export function Hero() {
	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.2,
				delayChildren: 0.1,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 30 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.6,
			},
		},
	};

	return (
		<section className="isolate py-16 md:py-20 lg:py-24 w-full container relative overflow-hidden">
			{/* Enhanced background with blue and white theme */}
			<div className="absolute inset-0 pointer-events-none">
				{/* Blue gradient background */}
				<div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-blue-100/30 dark:from-blue-950/20 dark:via-background dark:to-blue-900/10" />
				
				{/* Animated floating orbs */}
				<motion.div
					animate={{
						scale: [1, 1.1, 1],
						opacity: [0.3, 0.5, 0.3],
						x: [0, 20, 0],
					}}
					transition={{
						duration: 8,
						repeat: Infinity,
						ease: [0.4, 0, 0.6, 1],
					}}
					className="absolute top-20 right-1/4 w-64 h-64 bg-gradient-to-br from-blue-400/20 to-blue-600/10 rounded-full blur-3xl"
				/>
				
				<motion.div
					animate={{
						scale: [1.1, 1, 1.1],
						opacity: [0.2, 0.4, 0.2],
						x: [0, -15, 0],
					}}
					transition={{
						duration: 10,
						repeat: Infinity,
						ease: [0.4, 0, 0.6, 1],
						delay: 2,
					}}
					className="absolute bottom-32 left-1/4 w-80 h-80 bg-gradient-to-tr from-white/30 to-blue-300/20 dark:from-blue-800/10 dark:to-blue-600/5 rounded-full blur-3xl"
				/>

				{/* Animated geometric shapes */}
				<motion.div
					animate={{ rotate: 360 }}
					transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
					className="absolute top-32 left-16 w-4 h-4 border-2 border-blue-400/30 rounded-sm"
				/>
				
				<motion.div
					animate={{ rotate: -360 }}
					transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
					className="absolute bottom-40 right-20 w-6 h-6 border-2 border-blue-500/20 rounded-full"
				/>

				{/* Floating particles */}
				{[...Array(8)].map((_, i) => (
					<motion.div
						key={i}
						animate={{
							y: [0, -15, 0],
							opacity: [0.2, 0.5, 0.2],
						}}
						transition={{
							duration: 4 + i * 0.5,
							repeat: Infinity,
							ease: [0.4, 0, 0.6, 1],
							delay: i * 0.3,
						}}
						className="absolute w-1 h-1 bg-blue-400/40 rounded-full"
						style={{
							left: `${10 + i * 10}%`,
							top: `${20 + (i % 3) * 20}%`,
						}}
					/>
				))}
			</div>
			
			<motion.div 
				className="z-10 relative"
				variants={containerVariants}
				initial="hidden"
				animate="visible"
			>
				<div className="items-center gap-8 grid lg:grid-cols-2">
					<div className="mx-auto lg:mx-0 max-w-2xl text-left">
						<motion.div variants={itemVariants}>
							<motion.div
								whileHover={{ scale: 1.05 }}
								transition={{ type: "spring", stiffness: 300 }}
							>
								<Badge
									className="mb-4 px-4 py-2 rounded-full font-semibold text-sm bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-blue-300/20 text-blue-700 dark:text-blue-300 hover:from-blue-500/20 hover:to-blue-600/20 transition-all duration-300"
									variant="secondary"
								>
									<motion.div
										animate={{ rotate: [0, 360] }}
										transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
									>
										<GeminiIcon className="size-4 text-blue-600 dark:text-blue-400" />
									</motion.div>
									Khám phá thế giới STEM trực tuyến!
									
								</Badge>
							</motion.div>
						</motion.div>
						
						<motion.div variants={itemVariants}>
							<motion.h1 
								className="bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-blue-600 dark:from-white dark:via-blue-200 dark:to-blue-400 mb-4 font-bold text-transparent text-4xl md:text-5xl lg:text-6xl tracking-tight"
								animate={{
									y: [0, -8, 0],
								}}
								transition={{
									duration: 6,
									repeat: Infinity,
									ease: "easeInOut",
								}}
							>
								ViLAB - Nền tảng mô phỏng thí nghiệm thực hành STEM {" "}
								<motion.span 
									className="font-serif font-medium text-blue-600 dark:text-blue-400 italic"
									whileHover={{ scale: 1.05 }}
									transition={{ type: "spring", stiffness: 300 }}
								>
								
								</motion.span>
								<br />
							</motion.h1>
						</motion.div>
						
						<motion.p 
							className="mb-6 text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed"
							variants={itemVariants}
						>
						Nền tảng phòng thí nghiệm ảo hỗ trợ giáo viên và học sinh dạy và học thực hành STEM dễ dàng, trực quan và hiệu quả.
						</motion.p>

						<motion.div className="mt-6" variants={itemVariants}>
							<p className="mb-3 font-semibold text-gray-500 dark:text-gray-400 text-sm">
								Được xây dựng với các tiêu chí
							</p>
							<motion.div 
								className="gap-3 grid grid-cols-2 lg:grid-cols-3"
								variants={containerVariants}
							>
								{TECH_STACK.map((tech, index) => (
									<motion.div
										key={tech.id}
										variants={itemVariants}
										whileHover={{ scale: 1.05, y: -5 }}
										transition={{ type: "spring", stiffness: 300 }}
									>
										<TechCard
											icon={tech.icon}
											name={tech.name}
											description={tech.description}
											link={tech.link}
											index={index}
										/>
									</motion.div>
								))}
							</motion.div>
						</motion.div>
					</div>

					<motion.div 
						className="hidden lg:block relative"
						variants={itemVariants}
					>
						<motion.div
							animate={{
								y: [0, -10, 0],
								rotateY: [0, 5, 0],
							}}
							transition={{
								duration: 6,
								repeat: Infinity,
								ease: [0.4, 0, 0.6, 1],
							}}
						>
							<Card className="relative bg-gradient-to-b from-white/80 to-blue-50/50 dark:from-background/80 dark:to-blue-950/20 shadow-2xl backdrop-blur border-blue-200/20 dark:border-blue-800/20 p-0 overflow-hidden">
								{/* Glowing border effect */}
								<div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-transparent to-blue-600/20 rounded-lg blur-sm" />
								<div className="relative">
									<Image
										src={HeroImgLight}
										alt="Hình ảnh minh họa ViLAB"
										className="dark:hidden"
										priority
									/>
									<Image
										src={HeroImgDark}
										alt="Hình ảnh minh họa ViLAB"
										className="hidden dark:block"
										priority
									/>
								</div>
							</Card>
						</motion.div>
					</motion.div>
				</div>
			</motion.div>
		</section>
	);
}

const TechCard = ({
	icon,
	name,
	description,
	link,
	index,
}: {
	icon: React.ReactNode;
	name: string;
	description: string;
	link?: string;
	index?: number;
}) => {
	return (
		<motion.a
			href={link}
			target="_blank"
			rel="noopener noreferrer"
			className="no-underline"
			whileHover={{ scale: 1.02 }}
			whileTap={{ scale: 0.98 }}
			initial={{ opacity: 0, y: 20 }}
			animate={{ 
				opacity: 1, 
				y: 0,
				transition: { delay: (index || 0) * 0.1 }
			}}
		>
			<Card className="group hover:bg-blue-50/50 dark:hover:bg-blue-950/20 p-0 hover:border-blue-300/50 dark:hover:border-blue-700/50 h-full transition-all duration-300 bg-white/50 dark:bg-background/50 backdrop-blur-sm border-blue-200/20 dark:border-blue-800/20 hover:shadow-lg hover:shadow-blue-500/10">
				<CardContent className="flex items-center gap-3 p-3">
					<motion.div 
						className="flex-shrink-0 p-2 border border-blue-200/30 dark:border-blue-700/30 group-hover:border-blue-400/50 dark:group-hover:border-blue-500/50 rounded-md group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all bg-blue-50/30 dark:bg-blue-950/20"
						whileHover={{ rotate: 5 }}
						transition={{ type: "spring", stiffness: 300 }}
					>
						{icon}
					</motion.div>
					<div>
						<p className="font-medium text-sm text-gray-800 dark:text-gray-200 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">{name}</p>
						<p className="text-gray-500 dark:text-gray-400 text-xs group-hover:text-blue-600/80 dark:group-hover:text-blue-400/80 transition-colors">{description}</p>
					</div>
				</CardContent>
			</Card>
		</motion.a>
	);
};

export default TechCard;
