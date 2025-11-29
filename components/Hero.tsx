'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Users, Wallet, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-white to-amber-50/30" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary-200/20 to-amber-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-primary-100/30 to-orange-100/30 rounded-full blur-3xl" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full mb-8 shadow-sm"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-gray-700 font-medium">{t.hero.badge}</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              <span className="text-gray-900">{t.hero.title}</span>
              <br />
              <span className="text-gradient">{t.hero.titleHighlight}</span>
              <br />
              <span className="text-gray-900">{t.hero.titleEnd}</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-xl">
              {t.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.a
                href="#courses"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
              >
                {t.hero.cta}
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white border-2 border-gray-200 rounded-xl text-gray-700 font-semibold hover:border-primary-300 hover:bg-primary-50/30 transition-all duration-300 shadow-sm"
              >
                <span className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-600 ml-0.5" />
                </span>
                {t.hero.watchStories}
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: Users, value: '500K+', label: t.hero.stats.learners },
                { icon: Wallet, value: '₹50L+', label: t.hero.stats.earnings },
                { icon: TrendingUp, value: '92%', label: t.hero.stats.successRate },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center sm:text-left"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-50 rounded-xl mb-3">
                    <stat.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="font-display text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Course Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Card */}
              <div className="bg-white rounded-3xl p-6 shadow-2xl shadow-gray-200/50 border border-gray-100">
                {/* Video Preview */}
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-gray-800 to-gray-900">
                  <img 
                    src="/images/stock-trading.png"
                    alt="Trading Course Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Play Button - Centered */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 rounded-full shadow-xl grid place-items-center"
                  >
                    <Play className="w-6 h-6 text-primary-600" fill="currentColor" />
                  </motion.button>

                  {/* Live Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-red-500 rounded-full">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    <span className="text-xs font-semibold text-white">{t.hero.card.livePreview}</span>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/70 rounded text-xs text-white font-medium">
                    12:45
                  </div>
                </div>

                {/* Course Info */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-gray-900 mb-1">{t.hero.card.courseTitle}</h3>
                      <p className="text-sm text-gray-500">{t.hero.card.instructor}</p>
                    </div>
                    {/* Avatars */}
                    <div className="flex items-center">
                      <div className="flex -space-x-2">
                        {['🟢', '🟡', '🟠'].map((color, i) => (
                          <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-amber-400 border-2 border-white flex items-center justify-center text-xs">
                            {color}
                          </div>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">+5.2k {t.hero.card.joinedToday}</span>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">{t.hero.card.progress}</span>
                        <span className="text-primary-600 font-semibold">32%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full w-[32%] bg-gradient-to-r from-primary-500 to-amber-500 rounded-full" />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">{t.hero.card.students}</div>
                      <div className="font-bold text-gray-900">12.5k+</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -left-8 top-1/3 bg-white rounded-2xl p-4 shadow-xl border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                    <span className="text-lg">💰</span>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">{t.hero.card.instagramIncome}</div>
                    <div className="font-bold text-gray-900">₹2.5L/month</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
