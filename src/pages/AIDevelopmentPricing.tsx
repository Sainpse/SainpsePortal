import React, { useState, useRef } from 'react';
import PricingCard from '../components/PricingCard';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Brain, Shield, Zap, Crown, CheckCircle2, Star, Cpu, Network, Sparkles } from 'lucide-react';

const pricingPlans = [
  {
    title: 'Starter AI',
    price: 'R5000',
    annualPrice: 'R48000',
    savePercentage: 20,
    description: 'For businesses starting their AI journey with basic ML/AI integration needs.',
    features: [
      'Pre-trained model integration',
      'Basic API implementation',
      'Data preprocessing setup',
      'Model performance monitoring',
      '5 hours monthly consultation'
    ],
    featureDetails: {
      'Pre-trained model integration': 'Integrate existing AI models into your applications',
      'Basic API implementation': 'REST API endpoints for model interaction',
    },
    recommendation: 'Perfect for businesses starting with AI integration.'
  },
  {
    title: 'Advanced AI',
    price: 'R15000',
    annualPrice: 'R144000',
    savePercentage: 20,
    description: 'Custom AI solutions and advanced model development.',
    features: [
      'Everything in Starter AI, plus:',
      'Custom model development',
      'Advanced data pipeline setup',
      'Model fine-tuning & optimization',
      'Automated testing & deployment',
      '15 hours monthly consultation'
    ],
    featureDetails: {
      'Custom model development': 'Build specialized AI models for your needs',
      'Model fine-tuning': 'Optimize model performance for your use case',
    },
    recommendation: 'Ideal for businesses needing specialized AI solutions.',
    isPopular: true
  },
  {
    title: 'Enterprise AI',
    price: 'R35000',
    annualPrice: 'R336000',
    savePercentage: 20,
    description: 'Full-scale AI infrastructure and solution development.',
    features: [
      'Everything in Advanced AI, plus:',
      'Distributed AI infrastructure',
      'MLOps implementation',
      'Advanced monitoring & scaling',
      'Custom AI pipeline development',
      'Dedicated AI development team',
      '40 hours monthly consultation'
    ],
    featureDetails: {
      'Distributed AI infrastructure': 'Scale your AI solutions across clusters',
      'MLOps implementation': 'Automated ML lifecycle management',
    },
    recommendation: 'For organizations requiring comprehensive AI solutions.'
  },
  {
    title: 'Research & Innovation',
    price: 'Custom',
    description: 'Cutting-edge AI research and development projects.',
    features: [
      'Novel AI algorithm development',
      'Research paper collaboration',
      'Patent development support',
      'Custom hardware integration',
      'Unlimited consultation'
    ],
    featureDetails: {
      'Novel AI algorithm development': 'Develop new AI approaches and methods',
      'Research collaboration': 'Work with our AI research team'
    },
    recommendation: 'For organizations pushing AI boundaries.'
  }
];

const faqs = [
  {
    question: "What types of AI models can you develop?",
    answer: "We specialize in various AI domains including natural language processing, computer vision, reinforcement learning, and custom neural networks."
  },
  {
    question: "How long does AI model development take?",
    answer: "Timeline varies based on complexity - from 2-4 weeks for basic implementations to several months for custom solutions."
  },
  {
    question: "Do you provide model maintenance?",
    answer: "Yes, all our plans include ongoing monitoring and maintenance of deployed AI models."
  }
];

const AIDevelopmentPricing = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isAnnual, setIsAnnual] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for magnetic effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mouseXSpring = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(mouseY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      className="min-h-screen bg-midnight text-snow relative overflow-hidden"
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Elements with AI Theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.6, 0.2],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/3 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.1, 0.4, 0.1],
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Floating AI Icons */}
        <motion.div
          className="absolute top-1/3 left-1/5 text-accent/10"
          animate={{
            y: [-30, 30, -30],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Brain className="w-20 h-20" />
        </motion.div>
        <motion.div
          className="absolute top-2/3 right-1/5 text-accent/10"
          animate={{
            y: [30, -30, 30],
            rotate: [360, 180, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Network className="w-24 h-24" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 left-1/2 text-accent/5"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Cpu className="w-32 h-32" />
        </motion.div>
      </div>

      {/* Enhanced Back Button */}
      <Link to="/">
        <motion.div
          className="fixed top-8 left-8 z-50 flex items-center gap-3 px-6 py-3 rounded-2xl
                     bg-white/5 hover:bg-white/10 border border-white/20 backdrop-blur-xl
                     text-snow/80 hover:text-accent transition-all duration-300 group shadow-2xl"
          whileHover={{ scale: 1.05, x: -4, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="p-1 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors"
            whileHover={{ x: -3, rotate: -5 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.div>
          <span className="font-semibold">Back to Home</span>
          <motion.div
            className="w-2 h-2 bg-accent rounded-full opacity-0 group-hover:opacity-100"
            transition={{ duration: 0.2 }}
          />
        </motion.div>
      </Link>

      <div className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Revolutionary Header Section */}
          <div className="text-center mb-20">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Brain className="w-4 h-4 text-accent" />
              <span className="text-accent font-medium">AI Development</span>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                x: useTransform(mouseXSpring, (x) => (x - 640) * 0.02),
                y: useTransform(mouseYSpring, (y) => (y - 360) * 0.02),
              }}
            >
              <span className="bg-gradient-to-r from-accent via-accent/90 to-accent/70 text-transparent bg-clip-text relative">
                AI Solutions
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-transparent rounded-lg blur-xl opacity-0"
                  animate={{ opacity: [0, 0.5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-snow/80 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Harness the power of artificial intelligence with custom machine learning models
              and cutting-edge AI solutions tailored to your business.
            </motion.p>
          </div>

          {/* Enhanced Billing Toggle */}
          <div className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-4 p-2 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.button
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  !isAnnual
                    ? 'bg-accent text-white shadow-lg'
                    : 'text-snow/80 hover:text-snow'
                }`}
                onClick={() => setIsAnnual(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Monthly
              </motion.button>
              <motion.button
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 relative ${
                  isAnnual
                    ? 'bg-accent text-white shadow-lg'
                    : 'text-snow/80 hover:text-snow'
                }`}
                onClick={() => setIsAnnual(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Annual
                <motion.div
                  className="absolute -top-2 -right-2 bg-gradient-to-r from-accent to-accent/80 text-white text-xs px-2 py-1 rounded-full"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Save 20%
                </motion.div>
              </motion.button>
            </motion.div>
          </div>

          {/* Trust Indicators */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="inline-flex items-center gap-6 px-8 py-4 bg-accent/5 border border-accent/20 rounded-2xl backdrop-blur-sm"
              whileHover={{ scale: 1.02, y: -2 }}
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" />
                <span className="text-accent font-semibold">Enterprise Security</span>
              </div>
              <div className="w-px h-6 bg-accent/20" />
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-accent font-semibold">Scalable Solutions</span>
              </div>
              <div className="w-px h-6 bg-accent/20" />
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-accent" />
                <span className="text-accent font-semibold">Expert Support</span>
              </div>
            </motion.div>
          </div>

          {/* Revolutionary 3D Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.title}
                className="group relative"
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                style={{
                  transformStyle: "preserve-3d",
                  x: useTransform(mouseXSpring, (x) => {
                    if (hoveredCard !== index) return 0;
                    return (x - 640) * 0.05;
                  }),
                  y: useTransform(mouseYSpring, (y) => {
                    if (hoveredCard !== index) return 0;
                    return (y - 360) * 0.05;
                  }),
                }}
              >
                {/* Enhanced Pricing Card with 3D Effects */}
                <motion.div
                  className={`relative h-full rounded-3xl p-8 backdrop-blur-xl border transition-all duration-500 overflow-hidden ${
                    plan.isPopular
                      ? 'bg-gradient-to-br from-accent/10 via-white/5 to-accent/5 border-accent/30 shadow-2xl shadow-accent/10'
                      : 'bg-gradient-to-br from-white/5 via-white/3 to-white/5 border-white/10 hover:border-accent/20'
                  }`}
                  whileHover={{
                    scale: 1.05,
                    rotateY: hoveredCard === index ? 5 : 0,
                    z: 50
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Animated Background Gradient */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.5 }}
                  />

                  {/* Popular Badge with Enhanced Animation */}
                  {plan.isPopular && (
                    <motion.div
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                      initial={{ y: -20, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.15 + 0.5, type: "spring" }}
                    >
                      <motion.div
                        className="bg-gradient-to-r from-accent to-accent/80 text-white px-6 py-2 rounded-full text-sm font-bold shadow-xl flex items-center gap-2"
                        animate={{
                          boxShadow: [
                            "0 0 20px rgba(56, 173, 169, 0.3)",
                            "0 0 30px rgba(56, 173, 169, 0.5)",
                            "0 0 20px rgba(56, 173, 169, 0.3)"
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Crown className="w-4 h-4" />
                        Most Popular
                      </motion.div>
                    </motion.div>
                  )}

                  <div className="relative z-10">
                    {/* Plan Title with Enhanced Typography */}
                    <motion.h3
                      className="text-3xl font-bold mb-4 text-snow"
                      whileHover={{ scale: 1.05 }}
                    >
                      {plan.title}
                    </motion.h3>

                    {/* Dynamic Pricing Display */}
                    <div className="mb-6">
                      <motion.div
                        className="flex items-baseline gap-2 mb-2"
                        key={isAnnual ? 'annual' : 'monthly'}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="text-5xl font-bold bg-gradient-to-r from-accent to-accent/80 text-transparent bg-clip-text">
                          {isAnnual && plan.annualPrice ? plan.annualPrice : plan.price}
                        </span>
                        {plan.price !== 'Custom' && (
                          <span className="text-snow/60 text-lg">/month</span>
                        )}
                      </motion.div>

                      {isAnnual && plan.savePercentage && (
                        <motion.div
                          className="inline-flex items-center gap-1 px-3 py-1 bg-accent/20 rounded-full text-accent text-sm font-semibold"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          Save {plan.savePercentage}% annually
                        </motion.div>
                      )}
                    </div>

                    {/* Enhanced Description */}
                    <motion.p
                      className="text-snow/80 mb-8 leading-relaxed"
                      whileHover={{ color: "rgba(255, 255, 255, 0.9)" }}
                    >
                      {plan.description}
                    </motion.p>

                    {/* Features List with Staggered Animation */}
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          className="flex items-start gap-3 group/feature"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.15 + featureIndex * 0.1 }}
                          whileHover={{ x: 5 }}
                        >
                          <motion.div
                            className="p-1 rounded-full bg-accent/20 group-hover/feature:bg-accent/30 transition-colors"
                            whileHover={{ scale: 1.2, rotate: 90 }}
                          >
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                          </motion.div>
                          <span className="text-snow/80 group-hover/feature:text-snow transition-colors">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Recommendation Badge */}
                    <motion.p
                      className="text-sm text-accent/80 italic mb-6 p-3 bg-accent/5 rounded-xl border border-accent/10"
                      whileHover={{ backgroundColor: "rgba(56, 173, 169, 0.1)" }}
                    >
                      {plan.recommendation}
                    </motion.p>

                    {/* Enhanced CTA Button */}
                    <motion.button
                      className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 relative overflow-hidden group/btn ${
                        plan.isPopular
                          ? 'bg-gradient-to-r from-accent to-accent/80 text-white shadow-xl shadow-accent/25'
                          : 'bg-white/10 hover:bg-white/20 text-snow border border-white/20 hover:border-accent/30'
                      }`}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      <span className="relative z-10">
                        {plan.price === 'Custom' ? 'Contact AI Experts' : 'Get Started'}
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Enhanced Call-to-Action Section */}
          <div className="text-center mt-20 mb-32">
            <motion.div
              className="max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="bg-gradient-to-r from-white/5 via-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-8 mb-8"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-snow mb-4">
                  Ready to revolutionize with AI?
                </h3>
                <p className="text-snow/80 mb-6 text-lg">
                  Let our AI experts help you build intelligent solutions that transform your business operations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.a
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-accent/20 hover:bg-accent/30 text-accent rounded-xl font-semibold transition-all duration-300"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Sparkles className="w-5 h-5" />
                    Explore AI capabilities
                  </motion.a>
                  <motion.a
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-snow rounded-xl font-semibold transition-all duration-300 border border-white/20 hover:border-accent/30"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Brain className="w-5 h-5" />
                    Schedule AI consultation
                  </motion.a>
                </div>
              </motion.div>

              <motion.p
                className="text-snow/60 text-lg"
                whileHover={{ color: "rgba(255, 255, 255, 0.8)" }}
              >
                Discover our other services:{' '}
                <Link
                  to="/services/modernize"
                  className="text-accent hover:text-accent/80 underline decoration-accent/50 hover:decoration-accent transition-all duration-300 font-semibold"
                >
                  Website Modernization
                </Link>
                {' '}or{' '}
                <Link
                  to="/services/automation"
                  className="text-accent hover:text-accent/80 underline decoration-accent/50 hover:decoration-accent transition-all duration-300 font-semibold"
                >
                  Business Automation
                </Link>
              </motion.p>
            </motion.div>
          </div>

          {/* Revolutionary FAQ Section */}
          <div className="mt-32">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                className="text-4xl md:text-5xl font-bold mb-6 relative"
                style={{
                  x: useTransform(mouseXSpring, (x) => (x - 640) * 0.01),
                }}
              >
                <span className="bg-gradient-to-r from-accent via-accent/90 to-accent/70 text-transparent bg-clip-text">
                  Frequently Asked Questions
                </span>
                <motion.div
                  className="absolute -inset-2 bg-gradient-to-r from-accent/10 to-transparent rounded-lg blur-xl opacity-0"
                  animate={{ opacity: [0, 0.3, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </motion.h2>
              <p className="text-xl text-snow/70 max-w-2xl mx-auto">
                Everything you need to know about our AI development services
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  className="group relative"
                  initial={{ opacity: 0, y: 30, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.div
                    className="bg-gradient-to-br from-white/5 via-white/8 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-8 overflow-hidden relative
                             hover:border-accent/30 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-accent/10"
                  >
                    {/* Animated Background Gradient */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10 opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.5 }}
                    />

                    {/* Question with Enhanced Styling */}
                    <motion.h3
                      className="text-xl md:text-2xl font-bold mb-4 text-accent group-hover:text-accent/90 transition-colors relative z-10 flex items-center gap-3"
                      whileHover={{ x: 5 }}
                    >
                      <motion.div
                        className="w-2 h-2 bg-accent rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      />
                      {faq.question}
                    </motion.h3>

                    {/* Answer with Better Typography */}
                    <motion.p
                      className="text-snow/80 leading-relaxed text-lg relative z-10 group-hover:text-snow/90 transition-colors"
                      whileHover={{ x: 10 }}
                    >
                      {faq.answer}
                    </motion.p>

                    {/* Decorative Element */}
                    <motion.div
                      className="absolute top-4 right-4 w-12 h-12 bg-accent/10 rounded-full opacity-0 group-hover:opacity-100"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <div className="w-full h-full bg-gradient-to-r from-accent/20 to-transparent rounded-full" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIDevelopmentPricing;
