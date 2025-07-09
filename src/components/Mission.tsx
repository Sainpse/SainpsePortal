import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Brain, Users, Target, Rocket, Sparkles, Zap, ChevronLeft, ChevronRight } from 'lucide-react';

const Mission = () => {
  const containerRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const timelineProgress = useTransform(scrollYProgress, [0.2, 0.8], [0, 100]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const headerY = useTransform(scrollYProgress, [0, 0.3], [0, -30]);

  // Auto-progression effect
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % timelineData.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Pause auto-play on user interaction
  const handleStepChange = (newStep: number) => {
    setCurrentStep(newStep);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -60, y: 20 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };



  const nodeVariants = {
    hidden: { scale: 0, rotate: -180, opacity: 0 },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
        delay: 0.3
      }
    }
  };

  const timelineData = [
    {
      icon: Brain,
      title: "Our Foundation",
      subtitle: "Where Intelligence Converges",
      content: "The Sainpse Institute of augmented intelligence where human ingenuity and artificial intelligence converge to unlock extraordinary possibilities.",
      highlight: "Inspired by the brain's synapses, the essence of connection and emergence",
      additionalText: "we believe intelligent systems are not limited to technology but extend to society and organizations working in harmony.",
      color: "from-accent/5 via-accent/10 to-accent/5",
      badge: "Genesis",
      stats: "2024 - Present",
      year: "2024"
    },
    {
      icon: Users,
      title: "Our Mission",
      subtitle: "Empowering Collaboration",
      content: "Our mission is to empower individuals, business and communities to collaborate in ways that",
      highlight: "amplify intelligence, foster innovation, ease connection,",
      additionalText: "and drive transformative progress. By leveraging cutting-edge Augmented/AI tools and embracing the collective potential of networks, we aim to advance knowledge, spark creativity, and shape a future where intelligence is truly emergent at all levels.",
      color: "from-accent/5 via-accent/10 to-accent/5",
      badge: "Vision",
      stats: "Global Impact",
      year: "Present"
    },
    {
      icon: Rocket,
      title: "Our Movement",
      subtitle: "Beyond Philosophy",
      content: "Sainpse is more than a philosophy—it's a movement to inspire systems, both human and digital, to achieve more together than they ever could alone.",
      highlight: "A movement to inspire systems",
      additionalText: "",
      color: "from-accent/5 via-accent/10 to-accent/5",
      badge: "Future",
      stats: "Infinite Possibilities",
      year: "Future"
    }
  ];

  return (
    <section 
      ref={containerRef}
      id="mission" 
      className="py-20 md:py-32 bg-gradient-to-b from-midnight via-darkShade to-midnight relative overflow-hidden"
    >
      {/* Enhanced animated background decoration */}
      <motion.div 
        className="absolute inset-0"
        style={{ y: backgroundY }}
      >
        <motion.div 
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 20% 20%, rgba(56, 173, 169, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(56, 173, 169, 0.05) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, rgba(56, 173, 169, 0.08) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(56, 173, 169, 0.05) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 50%, rgba(56, 173, 169, 0.08) 0%, transparent 50%), radial-gradient(circle at 30% 70%, rgba(56, 173, 169, 0.05) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 20%, rgba(56, 173, 169, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(56, 173, 169, 0.05) 0%, transparent 50%)",
            ]
          }}
          transition={{ duration: 18, repeat: Infinity }}
        />
        
        {/* Minimal floating particles */}
        <motion.div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-15, 15, -15],
                opacity: [0.2, 0.4, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <motion.div
          className="text-center mb-20 md:mb-28"
          style={{ y: headerY }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div 
            className="inline-flex items-center gap-3 px-4 py-2 md:px-6 md:py-3 rounded-full bg-white/5 border border-accent/20 mb-6 md:mb-8 backdrop-blur-sm"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -1 }}
          >
            <Target className="w-4 h-4 md:w-5 md:h-5 text-accent/80" />
            <span className="text-sm md:text-base font-medium text-accent/80">Our Story</span>
          </motion.div>

          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-snow px-4"
            variants={itemVariants}
          >
            Our Mission{' '}
            <motion.span 
              className="text-accent"
              animate={{ 
                opacity: [1, 0.8, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Timeline
            </motion.span>
          </motion.h2>

          <motion.p 
            className="text-lg md:text-xl lg:text-2xl text-snow/60 max-w-4xl mx-auto px-4 leading-relaxed"
            variants={itemVariants}
          >
            The journey of how we envision the future of{' '}
            <span className="text-snow/80 font-medium">augmented intelligence</span>
          </motion.p>
        </motion.div>

        {/* Sophisticated Horizontal Timeline */}
        <div className="relative max-w-7xl mx-auto">
          {/* Desktop Horizontal Timeline */}
          <div className="hidden md:block">
            {/* Timeline Track */}
            <div className="relative mb-16">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent rounded-full transform -translate-y-1/2"></div>

              {/* Animated Progress Line */}
              <motion.div
                className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-accent via-accent to-accent/60 rounded-full transform -translate-y-1/2 origin-left"
                style={{
                  width: `${timelineProgress}%`,
                }}
                animate={{
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Timeline Nodes */}
              <div className="flex justify-between items-center relative">
                {timelineData.map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative flex flex-col items-center group cursor-pointer"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={nodeVariants}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleStepChange(index)}
                  >
                    {/* Node Circle */}
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent/80 border-4 border-midnight shadow-lg flex items-center justify-center z-10 ${
                        currentStep === index ? 'ring-4 ring-accent/30' : ''
                      }`}
                      whileHover={{
                        boxShadow: "0 0 30px rgba(56, 173, 169, 0.5)",
                        scale: 1.1
                      }}
                    >
                      <item.icon className="w-8 h-8 text-white" />

                      {/* Pulsing Ring */}
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-accent/40"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.4, 0, 0.4],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.5
                        }}
                      />
                    </motion.div>

                    {/* Year Label */}
                    <motion.div
                      className="mt-4 text-center"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <span className="text-sm font-bold text-accent">{item.year}</span>
                      <div className="text-xs text-snow/60 mt-1">{item.badge}</div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Content Display */}
            <motion.div
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12"
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-start gap-6">
                <motion.div
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                >
                  {React.createElement(timelineData[currentStep].icon, { className: "w-10 h-10 text-accent" })}
                </motion.div>

                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <motion.span
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-sm font-semibold text-accent"
                      whileHover={{ scale: 1.02 }}
                    >
                      <Zap className="w-3 h-3" />
                      {timelineData[currentStep].badge}
                    </motion.span>
                    <span className="text-sm text-snow/60 font-medium">{timelineData[currentStep].stats}</span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold text-snow mb-3">
                    {timelineData[currentStep].title}
                  </h3>
                  <p className="text-lg text-accent/80 font-medium mb-6 uppercase tracking-wider">
                    {timelineData[currentStep].subtitle}
                  </p>

                  <div className="text-snow/80 leading-relaxed text-lg">
                    {timelineData[currentStep].content}{' '}
                    {timelineData[currentStep].highlight && (
                      <span className="text-accent font-semibold">
                        {timelineData[currentStep].highlight}
                      </span>
                    )}
                    {timelineData[currentStep].additionalText && (
                      <span className="text-snow/80"> {timelineData[currentStep].additionalText}</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Navigation Controls */}
          <div className="hidden md:flex justify-center items-center gap-4 mt-12">
            <motion.button
              onClick={() => handleStepChange(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="p-3 rounded-full bg-white/10 border border-accent/30 text-accent hover:bg-accent/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Progress Indicators */}
            <div className="flex gap-2">
              {timelineData.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleStepChange(index)}
                  className={`relative w-3 h-3 rounded-full transition-all duration-300 ${
                    currentStep === index
                      ? 'bg-accent scale-125'
                      : 'bg-accent/30 hover:bg-accent/50'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {/* Auto-play progress ring */}
                  {currentStep === index && isAutoPlaying && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-accent/40"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.4, 0, 0.4],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={() => handleStepChange(Math.min(timelineData.length - 1, currentStep + 1))}
              disabled={currentStep === timelineData.length - 1}
              className="p-3 rounded-full bg-white/10 border border-accent/30 text-accent hover:bg-accent/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>


        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden">
          <div className="relative pl-2">
            {/* Mobile Timeline Line */}
            <div className="absolute left-8 top-0 w-1 h-full bg-gradient-to-b from-accent/20 via-accent/30 to-accent/20 rounded-full"></div>

            <div className="space-y-12">
              {timelineData.map((item, index) => (
                <motion.div
                  key={`mobile-${index}`}
                  className="relative flex items-start"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={itemVariants}
                >
                  {/* Mobile Timeline Node */}
                  <motion.div
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/80 border-3 border-midnight flex items-center justify-center z-10 shadow-lg mr-6 flex-shrink-0"
                    variants={nodeVariants}
                    whileHover={{
                      scale: 1.1,
                      boxShadow: "0 0 20px rgba(56, 173, 169, 0.4)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Mobile pulsing ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-accent/30"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.3
                      }}
                    />
                  </motion.div>

                  {/* Mobile Content Card */}
                  <motion.div
                    className="flex-1 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-accent/30 transition-all duration-500 overflow-hidden group"
                    variants={itemVariants}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Background gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    <div className="relative z-10">
                      {/* Badge and year */}
                      <motion.div
                        className="flex items-center justify-between mb-4"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-xs font-semibold text-accent">
                          <Zap className="w-3 h-3" />
                          {item.badge}
                        </span>
                        <div className="text-right">
                          <div className="text-sm font-bold text-accent">{item.year}</div>
                          <div className="text-xs text-snow/60">{item.stats}</div>
                        </div>
                      </motion.div>

                      <h3 className="text-xl font-bold text-snow mb-2 group-hover:text-accent transition-colors duration-300">{item.title}</h3>
                      <p className="text-sm font-medium text-accent/80 mb-4 uppercase tracking-wider group-hover:text-accent transition-colors duration-300">{item.subtitle}</p>
                      <p className="text-snow/80 leading-relaxed text-sm group-hover:text-snow/90 transition-colors duration-300">
                        {item.content}{' '}
                        {item.highlight && (
                          <span className="text-accent font-semibold">{item.highlight}</span>
                        )}
                        {item.additionalText && (
                          <span className="text-snow/80 group-hover:text-snow/90 transition-colors duration-300"> {item.additionalText}</span>
                        )}
                      </p>
                    </div>

                    {/* Decorative element */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-accent/5 group-hover:bg-accent/10 transition-all duration-500" />
                  </motion.div>
                </motion.div>
              ))}

              {/* Mobile End Node */}
              <motion.div
                className="relative flex items-center pl-2"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={itemVariants}
              >
                <motion.div
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-accent/80 border-3 border-midnight flex items-center justify-center shadow-lg mr-6"
                  variants={nodeVariants}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0 0 25px rgba(56, 173, 169, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    animate={{
                      rotate: 360,
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity }
                    }}
                  >
                    <Sparkles className="w-7 h-7 text-white" />
                  </motion.div>

                  {/* Pulsing ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-accent/30"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.4, 0, 0.4],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                    }}
                  />
                </motion.div>

                <motion.div
                  className="flex-1"
                  variants={itemVariants}
                >
                  <p className="text-base text-accent font-bold mb-1">The Future Begins</p>
                  <p className="text-sm text-snow/60">Where possibilities become reality</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;