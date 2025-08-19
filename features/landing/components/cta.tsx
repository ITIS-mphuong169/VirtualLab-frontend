"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTAPattern } from "./background-pattern";

export const CTA = () => {
  return (
    <section className="py-8 md:py-12 w-full container relative overflow-hidden">
      {/* Enhanced background with blue theme */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-white to-blue-100/30 dark:from-blue-950/15 dark:via-background dark:to-blue-900/10" />
        
        {/* Animated floating elements */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-16 right-1/4 w-32 h-32 bg-gradient-to-br from-blue-300/15 to-blue-500/8 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.15, 0.3, 0.15],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-tr from-white/25 to-blue-200/15 dark:from-blue-800/8 dark:to-blue-600/5 rounded-full blur-3xl"
        />

        {/* Sparkle particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
            className="absolute w-1 h-1 bg-blue-400/50 rounded-full"
            style={{
              left: `${8 + i * 7}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
          />
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <Card className="bg-gradient-to-r from-blue-500/10 via-blue-400/8 to-blue-600/10 dark:from-blue-800/15 dark:via-blue-700/10 dark:to-blue-900/15 border-blue-300/30 dark:border-blue-700/25 backdrop-blur-sm shadow-xl shadow-blue-500/10">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-6"
              >
                <motion.div 
                  className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-blue-100/80 to-blue-200/60 dark:from-blue-800/40 dark:to-blue-700/30 rounded-full mb-6 border border-blue-200/40 dark:border-blue-600/30"
                  animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Play className="size-6 text-blue-600 dark:text-blue-400" />
                </motion.div>
                <motion.h2 
                  className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-blue-600 dark:from-white dark:via-blue-200 dark:to-blue-300 text-transparent"
                  animate={{
                    y: [0, -2, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Sẵn sàng khám phá thế giới STEM?
                </motion.h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                  Tham gia cùng hàng nghìn giáo viên và học sinh đang sử dụng ViLAB để tạo ra những trải nghiệm học tập tuyệt vời
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Link href="/auth/login" passHref>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300">
                      Đăng nhập ngay
                      <ArrowRight className="size-4 ml-2" />
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/explore" passHref>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button variant="outline" size="lg" className="w-full sm:w-auto border-blue-300/50 dark:border-blue-600/40 text-blue-700 dark:text-blue-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 hover:border-blue-400/60 dark:hover:border-blue-500/50 transition-all duration-300">
                      Khám phá miễn phí
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="text-sm text-gray-500 dark:text-gray-400 mt-6"
              >
                Truy cập ngay • Hỗ trợ 24/7
              </motion.p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
};
