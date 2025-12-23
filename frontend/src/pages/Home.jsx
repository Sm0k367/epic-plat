import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiZap, FiImage, FiMusic, FiMessageSquare, FiShoppingCart, FiTool } from 'react-icons/fi'
import { motion } from 'framer-motion'

const Home = () => {
  const features = [
    {
      icon: FiImage,
      title: 'Image Generation',
      description: 'Create stunning images from text prompts using advanced AI models',
      color: 'from-pink-500 to-red-500',
    },
    {
      icon: FiMusic,
      title: 'Audio Synthesis',
      description: 'Generate high-quality audio with waveform visualization',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FiMessageSquare,
      title: 'AI Chat',
      description: 'Interact with intelligent AI assistant for guidance and support',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FiZap,
      title: 'Text Generation',
      description: 'Generate creative and contextual text for any purpose',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: FiShoppingCart,
      title: 'E-Commerce',
      description: 'Browse and purchase AI development tools and resources',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: FiTool,
      title: 'Work Tools',
      description: 'Access Epic Tech AI projects and development resources',
      color: 'from-indigo-500 to-purple-500',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-light dark:bg-gradient-dark py-20 md:py-0">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-epic-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container-epic relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
              <span className="gradient-text">Revolutionary AI</span>
              <br />
              <span className="text-neutral-900 dark:text-white">Creative Platform</span>
            </h1>

            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto">
              Combine multiple AI models across different modalities to create stunning content from simple text prompts. Image, audio, video, and text generation all in one place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link
                to="/dashboard"
                className="btn-epic-primary flex items-center gap-2 group"
              >
                Get Started
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#features"
                className="btn-epic-secondary"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-epic-600 dark:text-epic-400">10M+</div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Generations</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-epic-600 dark:text-epic-400">50K+</div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Active Users</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-epic-600 dark:text-epic-400">99.9%</div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Uptime</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-epic bg-white dark:bg-neutral-950">
        <div className="container-epic">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Everything you need to create amazing content with AI
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="card-epic group hover:shadow-epic-lg"
                >
                  <div className={`w-12 h-12 rounded-epic bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-epic bg-gradient-epic text-white">
        <div className="container-epic text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Ready to Create?
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of creators using Epic Tech AI to bring their ideas to life
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-epic-600 rounded-epic font-semibold hover:shadow-lg transition-shadow group"
            >
              Start Creating Now
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
