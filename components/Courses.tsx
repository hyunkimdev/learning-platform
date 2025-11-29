'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  Users, 
  Clock, 
  ArrowRight,
  TrendingUp,
  Instagram,
  Bitcoin,
  Youtube,
  ShoppingBag,
  Building,
  Play
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

const categoryIcons = [
  TrendingUp,
  TrendingUp,
  Instagram,
  ShoppingBag,
  Bitcoin,
  Building
];

const courseImages = [
  '/images/stock-trading.png',
  '/images/instagram-growth.png',
  '/images/crypto-trading.png',
  '/images/youtube-automation.png',
  '/images/ecommerce.png',
  '/images/real-estate.png',
];

export default function Courses() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="courses" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-amber-50/20 to-white" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-semibold mb-4">
            {t.courses.badge}
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t.courses.title}{' '}
            <span className="text-gradient">{t.courses.titleHighlight}</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.courses.description}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {t.courses.categories.map((category, index) => {
            const Icon = categoryIcons[index];
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(index)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeCategory === index
                    ? 'bg-gray-900 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.courses.items.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-2">
                {/* Course Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={courseImages[index]}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Tag Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full shadow-lg">
                      {course.tag}
                    </span>
                  </div>

                  {/* Play Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 rounded-full shadow-xl grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Play className="w-5 h-5 text-primary-600" fill="currentColor" />
                  </motion.button>

                  {/* Course Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-display text-lg font-bold text-white mb-1">
                      {course.title}
                    </h3>
                    <p className="text-white/80 text-sm">{course.subtitle}</p>
                  </div>
                </div>

                {/* Course Body */}
                <div className="p-6">
                  {/* Instructor */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-amber-400 rounded-full flex items-center justify-center text-white font-semibold">
                      {course.instructor.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{course.instructor}</div>
                      <div className="text-sm text-gray-500">{course.role}</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-5 text-sm">
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-semibold">{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Users className="w-4 h-4" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">{course.price}</span>
                      <span className="text-gray-400 line-through ml-2">{course.originalPrice}</span>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">
                      {t.courses.enrollNow}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a 
            href="#all-courses"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:border-primary-300 hover:bg-primary-50/30 transition-all duration-300"
          >
            {t.courses.viewAll}
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
