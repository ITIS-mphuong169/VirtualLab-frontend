"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GeminiIcon } from "@/components/common/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FEATURES } from "../utils/constants";
import type { IFeature } from "../utils/types";
import { FeaturesPattern } from "./background-pattern";

export const Features = () => {
	return (
		<section id="features" className="py-8 md:py-12 w-full container relative overflow-hidden">
			{/* Enhanced background with blue theme */}
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/20 to-white dark:from-background dark:via-blue-950/10 dark:to-background" />
				
				{/* Animated geometric elements */}
				<motion.div
					animate={{ rotate: 360 }}
					transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
					className="absolute top-20 right-20 w-6 h-6 border-2 border-blue-300/20 rounded-full"
				/>
				
				<motion.div
					animate={{ rotate: -360 }}
					transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
					className="absolute bottom-32 left-16 w-4 h-4 border-2 border-blue-400/25 rounded-sm"
				/>

				{/* Floating particles */}
				{[...Array(6)].map((_, i) => (
					<motion.div
						key={i}
						animate={{
							y: [0, -12, 0],
							opacity: [0.1, 0.3, 0.1],
						}}
						transition={{
							duration: 5 + i * 0.8,
							repeat: Infinity,
							ease: "easeInOut",
							delay: i * 0.4,
						}}
						className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
						style={{
							left: `${15 + i * 12}%`,
							top: `${25 + (i % 2) * 30}%`,
						}}
					/>
				))}
			</div>
			
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.5 }}
				className="flex flex-col justify-center items-center space-y-3 mb-8 text-center relative z-10"
			>
				<div className="flex justify-center items-center gap-4 mb-3">
					<motion.div
						whileHover={{ scale: 1.05 }}
						transition={{ type: "spring", stiffness: 300 }}
					>
						<Badge
							className="mb-3 px-4 py-2 rounded-full font-semibold text-sm bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-blue-300/20 text-blue-700 dark:text-blue-300 hover:from-blue-500/20 hover:to-blue-600/20 transition-all duration-300"
							variant="secondary"
						>
							<motion.div
								animate={{ rotate: [0, 360] }}
								transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
							>
								<GeminiIcon className="size-4 text-blue-600 dark:text-blue-400" />
							</motion.div>
							Tính năng chính
						</Badge>
					</motion.div>
				</div>
				<motion.p 
					className="bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-blue-600 dark:from-white dark:via-blue-200 dark:to-blue-300 font-bold text-transparent text-3xl md:text-4xl tracking-tight"
					animate={{
						y: [0, -3, 0],
					}}
					transition={{
						duration: 5,
						repeat: Infinity,
						ease: "easeInOut",
					}}
				>
					Các tính năng nổi bật
				</motion.p>
				<p className="max-w-[800px] text-gray-600 dark:text-gray-300 md:text-lg">
					Khám phá tổng quan các tính năng chính của nền tảng ViLAB
				</p>
			</motion.div>

			<div className="gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-8 relative z-10">
				{FEATURES.map((feature, index) => (
					<motion.div
						key={feature.name}
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.5, delay: index * 0.1 }}
					>
						<FeatureCard feature={feature} />
					</motion.div>
				))}
			</div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.5, delay: 0.6 }}
				className="flex justify-center mt-8 relative z-10"
				style={{ position: "relative", zIndex: 20 }}
			>
				<Link href="/explore" passHref>
					<motion.div
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						<Button size="lg" className="z-20 relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300">
							Khám phá ngay
							<ArrowRight className="size-4" />
						</Button>
					</motion.div>
				</Link>
			</motion.div>
		</section>
	);
};

const FeatureCard = ({ feature }: { feature: IFeature }) => {
	return (
		<motion.div
			whileHover={{
				y: -8,
				scale: 1.02,
				transition: { duration: 0.3 },
			}}
			className="h-full"
		>
			<Card className="hover:shadow-xl hover:shadow-blue-500/15 p-0 hover:border-blue-400/50 dark:hover:border-blue-600/40 h-full overflow-hidden transition-all cursor-pointer backdrop-blur-sm bg-white/80 dark:bg-background/80 border-blue-200/30 dark:border-blue-800/20">
				<div className="relative p-6 h-full flex flex-col items-center text-center">
					<div className="-top-12 -right-12 absolute bg-gradient-to-b from-blue-400/15 to-blue-600/5 dark:from-blue-500/10 dark:to-blue-700/3 opacity-80 blur-3xl w-32 h-32 pointer-events-none" />
					<div className="z-10 relative flex flex-col items-center">
						<motion.div 
							className="flex justify-center items-center bg-gradient-to-br from-blue-100/80 to-blue-200/60 dark:from-blue-900/40 dark:to-blue-800/30 mb-4 rounded-lg size-12 text-blue-600 dark:text-blue-400 border border-blue-200/40 dark:border-blue-700/30"
							whileHover={{ scale: 1.1, rotate: 5 }}
							transition={{ type: "spring", stiffness: 300 }}
						>
							{feature.icon}
						</motion.div>
						<p className="mb-3 font-semibold text-xl text-gray-800 dark:text-gray-200 text-center">{feature.name}</p>
						<p className="text-gray-600 dark:text-gray-300 text-center">{feature.description}</p>
					</div>
				</div>
			</Card>
		</motion.div>
	);
};
