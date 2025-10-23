import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Простой компонент Button
const Button = ({
  children,
  className = "",
  onClick,
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      className={`px-4 py-2 rounded-md font-medium transition-all duration-200 ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default function NeurotrainLanding() {
  const [showRegister, setShowRegister] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showMainPanel, setShowMainPanel] = useState(false);
  const [fadeKey, setFadeKey] = useState(0);
  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    password: "",
  });
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  // Обработчик изменения полей формы
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // --- Very visible falling stars with bright trails ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const initCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const DPR = window.devicePixelRatio || 1;

      canvas.width = width * DPR;
      canvas.height = height * DPR;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(DPR, DPR);
      return { width, height };
    };

    let { width, height } = initCanvas();

    // Bright color palette for stars
    const colors = [
      "#8B5CF6",
      "#7C3AED",
      "#60A5FA",
      "#A78BFA",
      "#C4B5FD",
      "#38BDF8",
      "#F472B6",
      "#FB7185",
      "#FDBA74",
    ];

    class FallingStar {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        // Start from random positions at the top
        this.x = Math.random() * width;
        this.y = -5 - Math.random() * 100;

        // Star properties for better visibility
        this.speed = 3 + Math.random() * 5;
        this.angle = Math.PI / 2 + (Math.random() - 0.5) * 0.3;

        // Velocity components
        this.vx =
          Math.cos(this.angle) *
          this.speed *
          (Math.random() > 0.5 ? 1 : -1) *
          0.3;
        this.vy = Math.sin(this.angle) * this.speed;

        // Much more visible visual properties
        this.size = 1 + Math.random() * 2; // Larger stars
        this.tailLength = 40 + Math.random() * 80; // Much longer tails
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = 0.8 + Math.random() * 0.2; // Much brighter
        this.pulseSpeed = 0.5 + Math.random() * 1.5;
        this.pulsePhase = Math.random() * Math.PI * 2;

        // Life cycle
        this.life = 0;
        this.maxLife = 80 + Math.random() * 120;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Slight acceleration
        this.vy *= 1.003;
        this.vx *= 1.001;

        // Pulsating effect
        this.pulsePhase += this.pulseSpeed * 0.01;
        const pulse = 0.8 + 0.2 * Math.sin(this.pulsePhase);
        this.currentAlpha = this.alpha * pulse;

        this.life++;

        // Reset if out of bounds or too old
        if (
          this.y > height + 50 ||
          this.x < -50 ||
          this.x > width + 50 ||
          this.life > this.maxLife
        ) {
          this.reset();
        }
      }

      draw(ctx) {
        // Draw very visible glowing tail
        const tailX = this.x - this.vx * this.tailLength;
        const tailY = this.y - this.vy * this.tailLength;

        // Create very bright gradient for the tail
        const gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(0.1, this.color);
        gradient.addColorStop(0.3, this.color + "DD");
        gradient.addColorStop(0.6, this.color + "99");
        gradient.addColorStop(0.9, this.color + "33");
        gradient.addColorStop(1, "rgba(0,0,0,0)");

        // Draw thick tail line for maximum visibility
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.size * 3; // Much thicker tails
        ctx.lineCap = "round";
        ctx.globalAlpha = this.currentAlpha;
        ctx.stroke();

        // Draw very bright star head
        ctx.globalAlpha = 1;

        // Bright outer glow
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 25;
        ctx.arc(this.x, this.y, this.size + 2, 0, Math.PI * 2);
        ctx.fill();

        // Very bright white core
        ctx.beginPath();
        ctx.fillStyle = "#FFFFFF";
        ctx.shadowColor = "#FFFFFF";
        ctx.shadowBlur = 15;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Additional bright spot
        ctx.beginPath();
        ctx.fillStyle = "#FFFFFF";
        ctx.arc(this.x, this.y, this.size * 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Reset shadow
        ctx.shadowBlur = 0;
      }
    }

    // More visible background stars
    class BackgroundStar {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = 0.3 + Math.random() * 1.2; // Larger background stars
        this.brightness = 0.4 + Math.random() * 0.8; // Brighter
        this.twinkleSpeed = 0.3 + Math.random() * 2;
        this.twinklePhase = Math.random() * Math.PI * 2;
      }

      update() {
        this.twinklePhase += this.twinkleSpeed * 0.01;
      }

      draw(ctx) {
        const twinkle = 0.7 + 0.3 * Math.sin(this.twinklePhase);
        ctx.globalAlpha = this.brightness * twinkle;
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Create many falling stars for maximum visibility
    const fallingStars = Array.from({ length: 50 }, () => new FallingStar());
    const backgroundStars = Array.from(
      { length: 120 },
      () => new BackgroundStar()
    );

    const handleResize = () => {
      ({ width, height } = initCanvas());
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      // Clear with very subtle overlay for longer trails
      ctx.fillStyle = "rgba(6,3,20,0.02)"; // More transparent for longer trails
      ctx.fillRect(0, 0, width, height);

      // Draw background stars first
      backgroundStars.forEach((star) => {
        star.update();
        star.draw(ctx);
      });

      // Draw falling stars
      fallingStars.forEach((star) => {
        star.update();
        star.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    // Start the animation
    render();

    // Cleanup function
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();
    console.log("Registration data:", formData);

    setShowRegister(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFadeKey((k) => k + 1);
      setShowMainPanel(true);
    }, 2100);
  };

  // 3D Logo Component
  const NeurotrainLogo = () => (
    <div className="relative flex items-center justify-center mb-8">
      <motion.div
        initial={{ scale: 0, rotateY: -180 }}
        animate={{ scale: 1, rotateY: 0 }}
        transition={{ duration: 1, type: "spring", stiffness: 100 }}
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          perspective: "1000px",
        }}
      >
        {/* Large 3D N */}
        <div className="relative">
          {/* Back layer - shadow */}
          <div
            className="absolute text-8xl md:text-9xl font-black text-purple-900 opacity-60"
            style={{
              transform: "translateZ(-30px)",
            }}
          >
            N
          </div>

          {/* Main 3D N */}
          <div
            className="text-8xl md:text-9xl font-black bg-gradient-to-b from-purple-400 to-purple-600 bg-clip-text text-transparent"
            style={{
              transform: "translateZ(20px)",
              textShadow: `
                0 0 20px rgba(139, 92, 246, 0.8),
                0 0 40px rgba(139, 92, 246, 0.6),
                0 0 60px rgba(139, 92, 246, 0.4),
                2px 2px 0 rgba(0, 0, 0, 0.3)
              `,
            }}
          >
            N
          </div>

          {/* Front highlight */}
          <div
            className="absolute top-0 left-0 text-8xl md:text-9xl font-black bg-gradient-to-b from-white to-purple-200 bg-clip-text text-transparent opacity-70"
            style={{
              transform: "translateZ(40px)",
            }}
          >
            N
          </div>
        </div>
      </motion.div>

      {/* Neurotrain text */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="ml-6"
      >
        <div className="text-4xl md:text-5xl font-bold text-white">
          eurotrain
        </div>
        <div className="text-sm text-purple-300 mt-2 font-light tracking-widest">
          AI-POWERED MIND TRAINING
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#1a0033] to-black text-white overflow-hidden">
      {/* Canvas: very visible falling stars */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 -z-10 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Top nav (hidden when main panel) */}
      {!showMainPanel && (
        <nav className="absolute top-4 left-0 right-0 flex items-center justify-between px-6 z-30">
          <div className="text-left">
            <div className="text-purple-300 font-bold text-lg">Neurotrain</div>
            <div className="text-xs text-white/60">
              Train your mind with the power of AI
            </div>
          </div>
          <div>
            <Button
              onClick={() => setShowRegister(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
            >
              Start
            </Button>
          </div>
        </nav>
      )}

      {/* Main hero / panel area */}
      <AnimatePresence mode="wait">
        {!showMainPanel ? (
          <motion.div
            key={`hero-${fadeKey}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6 }}
            className="relative z-20 max-w-3xl px-6"
          >
            <NeurotrainLogo />
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Train your mind with the power of AI — practice stressful
              conversations, receive precise feedback and track progress.
            </p>
            <div className="flex justify-center gap-4">
              <Button
                onClick={() => setShowRegister(true)}
                className="bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200"
              >
                Discover more
              </Button>
              <Button
                onClick={() => setShowRegister(true)}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
              >
                Create account
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`panel-${fadeKey}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6 }}
            className="relative z-20 w-full px-6"
          >
            <div className="max-w-4xl mx-auto py-12">
              <NeurotrainLogo />
              <p className="text-white/80 mb-6">
                From here you can access your profile, start simulations and
                review reports.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-purple-400 transition-colors">
                  <h3 className="text-xl font-semibold mb-3">Profile</h3>
                  <p className="text-white/60">Manage your account settings</p>
                </div>
                <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-purple-400 transition-colors">
                  <h3 className="text-xl font-semibold mb-3">AI Training</h3>
                  <p className="text-white/60">Start new simulations</p>
                </div>
                <div className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-purple-400 transition-colors">
                  <h3 className="text-xl font-semibold mb-3">Reports</h3>
                  <p className="text-white/60">View your progress analytics</p>
                </div>
              </div>
              <Button
                onClick={() => {
                  setShowMainPanel(false);
                  setFormData({ username: "", phone: "", password: "" });
                }}
                className="mt-8 bg-white/10 hover:bg-white/20 text-white border border-white/20"
              >
                Back to Home
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Registration Modal */}
      <AnimatePresence>
        {showRegister && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.28 }}
              onSubmit={handleRegister}
              className="bg-gradient-to-b from-white/6 to-white/4 border border-white/10 rounded-2xl p-8 w-80 md:w-96 text-left"
            >
              <h3 className="text-2xl font-bold text-white mb-2">
                Create your account
              </h3>
              <p className="text-white/60 mb-4">
                Join Neurotrain and start personalized AI simulations.
              </p>

              <label className="block text-sm text-white/70 mb-1">
                Username
              </label>
              <input
                required
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full mb-3 px-3 py-2 rounded-lg bg-white/10 text-white outline-none border border-white/20 focus:border-purple-500 placeholder-white/60"
                placeholder="Enter your username"
              />

              <label className="block text-sm text-white/70 mb-1">
                Phone number
              </label>
              <input
                required
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full mb-3 px-3 py-2 rounded-lg bg-white/10 text-white outline-none border border-white/20 focus:border-purple-500 placeholder-white/60"
                placeholder="Your phone number"
              />

              <label className="block text-sm text-white/70 mb-1">
                Password
              </label>
              <input
                required
                name="password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full mb-4 px-3 py-2 rounded-lg bg-white/10 text-white outline-none border border-white/20 focus:border-purple-500 placeholder-white/60"
                placeholder="Create a password"
              />

              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Create account
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowRegister(false)}
                  className="bg-white/6 hover:bg-white/10 text-white"
                >
                  Cancel
                </Button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success animation (transparent check) */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white/3 backdrop-blur-md rounded-full p-10 border border-white/20 shadow-2xl"
            >
              <motion.svg
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                className="w-20 h-20 text-green-300/80"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <motion.path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                />
              </motion.svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer (hidden when main panel visible) */}
      {!showMainPanel && (
        <footer className="absolute bottom-6 text-white/50 text-sm z-20">
          © 2025 Neurotrain — All rights reserved
        </footer>
      )}
    </div>
  );
}
