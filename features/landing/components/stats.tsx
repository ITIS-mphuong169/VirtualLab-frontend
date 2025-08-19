"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, FlaskConical, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StatsPattern } from "./background-pattern";

const statsData = [
  {
    icon: <Users className="size-8" />,
    value: "10,000+",
    label: "Học sinh đang sử dụng",
    description: "Từ các trường học trên toàn quốc"
  },
  {
    icon: <BookOpen className="size-8" />,
    value: "500+",
    label: "Bài giảng STEM",
    description: "Được tạo bởi giáo viên"
  },
  {
    icon: <FlaskConical className="size-8" />,
    value: "50+",
    label: "Mô phỏng thí nghiệm",
    description: "Các môn Vật lý, Hóa học, Sinh học"
  },
  {
    icon: <Award className="size-8" />,
    value: "95%",
    label: "Hài lòng",
    description: "Từ giáo viên và học sinh"
  }
];

export const Stats = () => {
  return (
    <section className="py-8 md:py-12 w-full container relative overflow-hidden">
      {/* Enhanced background with blue theme */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-white to-blue-100/20 dark:from-blue-950/10 dark:via-background dark:to-blue-900/5" />
        
        {/* Subtle animated orbs */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-10 right-1/3 w-48 h-48 bg-gradient-to-br from-blue-300/10 to-blue-500/5 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1.05, 1, 1.05],
            opacity: [0.15, 0.25, 0.15],
            x: [0, -8, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          className="absolute bottom-10 left-1/4 w-56 h-56 bg-gradient-to-tr from-white/20 to-blue-200/10 dark:from-blue-800/5 dark:to-blue-600/3 rounded-full blur-3xl"
        />
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8 relative z-10"
      >
        <motion.h2 
          className="text-2xl md:text-3xl font-bold mb-4 bg-clip-text bg-gradient-to-r from-gray-900 via-blue-700 to-blue-600 dark:from-white dark:via-blue-200 dark:to-blue-300 text-transparent"
          animate={{
            y: [0, -2, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ViLAB trong số liệu
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Nền tảng học tập STEM được tin tưởng bởi hàng nghìn giáo viên và học sinh trên toàn quốc
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ 
              y: -5,
              scale: 1.02,
            }}
          >
            <Card className="hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 h-full backdrop-blur-sm bg-white/70 dark:bg-background/70 border-blue-200/30 dark:border-blue-800/20 hover:border-blue-300/50 dark:hover:border-blue-600/30">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <motion.div 
                    className="p-3 bg-gradient-to-br from-blue-100/80 to-blue-200/60 dark:from-blue-900/40 dark:to-blue-800/30 rounded-lg text-blue-600 dark:text-blue-400 border border-blue-200/40 dark:border-blue-700/30"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {stat.icon}
                  </motion.div>
                </div>
                <motion.div 
                  className="text-2xl md:text-3xl font-bold mb-2 bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-300 text-transparent"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  }}
                >
                  {stat.value}
                </motion.div>
                <div className="font-semibold mb-2 text-gray-800 dark:text-gray-200">{stat.label}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
