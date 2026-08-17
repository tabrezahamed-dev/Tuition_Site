import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';

const ContactHero = () => {
  const phrases = [
    "Let's Connect",
    "Get in Touch",
    "Reach Out",
    "Contact Us",
    "We're Here"
  ];
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Typing effect
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    const fullText = phrases[currentPhrase];

    if (isDeleting) {
      setDisplayText(fullText.substring(0, displayText.length - 1));
      setTypingSpeed(75);
    } else {
      setDisplayText(fullText.substring(0, displayText.length + 1));
      setTypingSpeed(150);
    }

    if (!isDeleting && displayText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentPhrase((currentPhrase + 1) % phrases.length);
      setTypingSpeed(500);
    } else {
      timer = setTimeout(() => {}, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentPhrase, typingSpeed]);

  // Interactive particles
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    if (!ctx) return;
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseSize: number;
      hue: number;
    }

    let particles: Particle[] = [];
    let mouse: { x: number | null; y: number | null } = { x: null, y: null };

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    const createParticle = (x: number, y: number) => ({
      x,
      y,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      size: Math.random() * 3 + 1,
      baseSize: Math.random() * 3 + 1,
      hue: Math.random() < 0.5 ? 200 : 320, // Blue or pink
    });

    const initParticles = () => {
      particles = [];
      const particleCount = window.innerWidth < 640 ? 50 : 100;
      for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle(
          Math.random() * (canvas?.width || 0),
          Math.random() * (canvas?.height || 0)
        ));
      }
    };

    const animateParticles = () => {
      if (!ctx) return;
      if (!canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse interaction
        if (mouse.x && mouse.y) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            p.size = p.baseSize * 1.5;
            p.vx += dx / dist * 0.1;
            p.vy += dy / dist * 0.1;
          } else {
            p.size = p.baseSize;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${p.hue}, 70%, 60%)`;
        ctx.fill();

        // Connect nearby particles
        particles.forEach(other => {
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `hsla(${p.hue}, 70%, 60%, ${1 - dist / 80})`;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animateParticles);
    };

    resizeCanvas();
    initParticles();
    animateParticles();

    window.addEventListener('resize', resizeCanvas);
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Ripple effect for buttons
  const createRipple = (e: React.MouseEvent<HTMLButtonElement>, button: HTMLButtonElement) => {
    const span = document.createElement('span');
    span.classList.add('ripple');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();
    span.style.width = span.style.height = `${diameter}px`;
    span.style.left = `${e.clientX - rect.left - radius}px`;
    span.style.top = `${e.clientY - rect.top - radius}px`;
    button.appendChild(span);
    setTimeout(() => span.remove(), 600);
  };

  return (
    <div className="relative overflow-hidden bg-gray-900 text-white font-sans">
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Animated Circuitry Lines */}
      <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
        <motion.path
          d="M0 200 C200 100, 400 300, 600 200 S1000 100, 1200 300 T1800 200"
          fill="none"
          stroke="rgba(59, 130, 246, 0.3)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M0 600 C300 500, 500 700, 800 600 S1200 500, 1500 700 T2000 600"
          fill="none"
          stroke="rgba(236, 72, 153, 0.3)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear', delay: 2 }}
        />
      </svg>

      <div className="container mx-auto px-4 py-24 sm:py-32 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center mb-6 bg-blue-400/20 px-4 py-2 rounded-full border border-blue-400/50 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
          >
            <Sparkles className="w-5 h-5 mr-2 text-blue-300" />
            <span className="text-blue-200 font-medium">Contact Our Team</span>
          </motion.div>

          {/* Holographic Typing Text */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 relative"
            style={{ perspective: '1000px' }}
          >
            <div className="relative inline-block" style={{ width: '20ch', verticalAlign: 'top' }}>
              <AnimatePresence mode="wait">
                {displayText.split('').map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    initial={{ opacity: 0, x: Math.random() * 20 - 10, y: Math.random() * 20 - 10, rotateX: 30 }}
                    animate={{ opacity: 1, x: 0, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, x: Math.random() * 20 - 10, y: Math.random() * 20 - 10 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="inline-block font-mono text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.7)]"
                    aria-hidden="true"
                  >
                    {char}
                  </motion.span>
                ))}
              </AnimatePresence>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="absolute right-0 top-0 bottom-0 w-1 bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.7)]"
                style={{ transform: 'translateX(4px)' }}
              />
            </div>
            <span className="sr-only">{displayText}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Let's start a conversation about how we can help you achieve your educational goals.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(59,130,246,0.7)' }}
              whileTap={{ scale: 0.95, rotate: 2 }}
              onClick={e => createRipple(e, e.currentTarget)}
              className="relative px-8 py-4 bg-blue text-white rounded-lg font-semibold text-lg shadow-[0_0_10px_rgba(59,130,246,0.5)] overflow-hidden"
            >
              Schedule a Call
              <span className="absolute inset-0 bg-white/30 opacity-0 ripple rounded-full transition-all duration-600 ease-out" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(236,72,153,0.7)' }}
              whileTap={{ scale: 0.95, rotate: -2 }}
              onClick={e => createRipple(e, e.currentTarget)}
              className="relative px-8 py-4 bg-white text-black rounded-lg font-semibold text-lg shadow-[0_0_10px_rgba(236,72,153,0.5)] overflow-hidden"
            >
              Send Message
              <span className="absolute inset-0 bg-white/30 opacity-0 ripple rounded-full transition-all duration-600 ease-out" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Futuristic Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative w-12 h-12 rounded-full bg-blue-400/20 border border-blue-400/50 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]"
        >
          <ChevronDown className="w-6 h-6 text-blue-400" />
          <motion.div
            animate={{ y: [0, 20], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute w-2 h-2 bg-blue-400 rounded-full -bottom-4 shadow-[0_0_10px_rgba(59,130,246,0.7)]"
          />
        </motion.div>
        <span className="absolute top-full mt-4 text-sm text-gray-400">Scroll Down</span>
      </motion.div>

      <style>{`
        .ripple {
          position: absolute;
          transform: scale(0);
          animation: ripple 600ms linear;
        }
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactHero;