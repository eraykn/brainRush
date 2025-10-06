"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import { gsap } from "gsap";

export default function SignUp() {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [particles, setParticles] = useState<Array<{left: number, top: number, delay: number}>>([]);
  const formRef = useRef<HTMLDivElement>(null);
  const loginFormRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate floating particles
    setParticles(
      Array.from({ length: 30 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5
      }))
    );

    // Animate form entrance
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" }
      );
    }
  }, []);

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 25;
    if (password.match(/[0-9]/)) strength += 25;
    if (password.match(/[^a-zA-Z0-9]/)) strength += 25;
    return strength;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === "password") {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add your signup logic here
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 25) return "bg-red-500";
    if (passwordStrength <= 50) return "bg-orange-500";
    if (passwordStrength <= 75) return "bg-yellow-500";
    return "bg-emerald-500";
  };

  const getStrengthText = () => {
    if (passwordStrength <= 25) return "Weak";
    if (passwordStrength <= 50) return "Fair";
    if (passwordStrength <= 75) return "Good";
    return "Strong";
  };

  const handleSignInClick = () => {
    setShowLoginForm(true);
    
    // Animate login form entrance
    if (loginFormRef.current) {
      gsap.fromTo(
        loginFormRef.current,
        { opacity: 0, scale: 0.8, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(1.7)" }
      );
    }
  };

  const handleBackToSignUp = () => {
    setShowLoginForm(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    // Check credentials
    if (email === 'admin@admin.com' && password === 'admin') {
      // Save user data to localStorage
      const userData = {
        email: email,
        username: 'Admin',
        joinDate: new Date().toISOString(),
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
      };
      
      localStorage.setItem('brainrush_user', JSON.stringify(userData));
      
      // Redirect to profile page
      window.location.href = '/profile';
    } else {
      alert('Invalid credentials! ❌\n\nPlease use:\nEmail: admin@admin.com\nPassword: admin');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-emerald-950 relative overflow-hidden">
      <Navbar />

      {/* Animated Background Particles */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `float ${5 + Math.random() * 10}s ${particle.delay}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>

      <main className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Marketing Content */}
            <div className="text-white space-y-8">
              <div>
                <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 rounded-full backdrop-blur-sm">
                  <span className="text-emerald-400 text-sm font-bold">🚀 JOIN THE REVOLUTION</span>
                </div>
                
                <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(16,185,129,0.8)]">
                  Unlock Your
                  <br />
                  Brain's Potential
                </h1>
                
                <p className="text-xl text-gray-300 leading-relaxed">
                  Join thousands of users improving their cognitive abilities through scientifically designed brain training exercises.
                </p>
              </div>

              {/* Feature List */}
              <div className="space-y-4">
                {[
                  { icon: "🎯", title: "Track Your Progress", desc: "Detailed analytics and performance metrics" },
                  { icon: "🏆", title: "Compete Globally", desc: "Join leaderboards and challenge others" },
                  { icon: "🧠", title: "Personalized Training", desc: "AI-powered workout recommendations" },
                  { icon: "📊", title: "Advanced Stats", desc: "Deep insights into your cognitive abilities" }
                ].map((feature, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-emerald-500/10 rounded-xl hover:border-emerald-500/30 transition-all duration-300 group"
                  >
                    <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{feature.title}</h3>
                      <p className="text-gray-400 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-6 pt-6 border-t border-gray-700">
                <div>
                  <div className="text-3xl font-bold text-emerald-400">0</div>
                  <div className="text-sm text-gray-400">Active Users</div>
                </div>
                <div className="w-px h-12 bg-gray-700"></div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400">50+</div>
                  <div className="text-sm text-gray-400">Tests Completed</div>
                </div>
                <div className="w-px h-12 bg-gray-700"></div>
                <div>
                  <div className="text-3xl font-bold text-purple-400">5.0★</div>
                  <div className="text-sm text-gray-400">User Rating</div>
                </div>
              </div>
            </div>

            {/* Right Side - Sign Up Form or Login Form */}
            <div ref={showLoginForm ? loginFormRef : formRef} className="relative">
              {/* Glowing effect behind form */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 blur-3xl rounded-3xl"></div>
              
              {!showLoginForm ? (
                // Sign Up Form
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-2xl border-2 border-emerald-500/30 rounded-3xl p-8 shadow-[0_0_60px_rgba(16,185,129,0.3)]">
                
                {/* Form Header */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl mb-4 shadow-[0_0_30px_rgba(16,185,129,0.6)]">
                    <span className="text-3xl">🧠</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
                  <p className="text-gray-400">Start your brain training journey today</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Username Field */}
                  <div className="relative">
                    <label className="block text-sm font-bold text-emerald-400 mb-2">
                      Username
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                      </div>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("username")}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-12 pr-4 py-3 bg-black/50 border-2 ${
                          focusedField === "username" 
                            ? "border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]" 
                            : "border-gray-700"
                        } rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none`}
                        placeholder="Enter your username"
                        required
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <label className="block text-sm font-bold text-emerald-400 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                        </svg>
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-12 pr-4 py-3 bg-black/50 border-2 ${
                          focusedField === "email" 
                            ? "border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]" 
                            : "border-gray-700"
                        } rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none`}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="relative">
                    <label className="block text-sm font-bold text-emerald-400 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                        </svg>
                      </div>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("password")}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-12 pr-4 py-3 bg-black/50 border-2 ${
                          focusedField === "password" 
                            ? "border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]" 
                            : "border-gray-700"
                        } rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none`}
                        placeholder="Create a strong password"
                        required
                      />
                    </div>
                    
                    {/* Password Strength Indicator */}
                    {formData.password && (
                      <div className="mt-2 space-y-2">
                        <div className="flex gap-1">
                          {[25, 50, 75, 100].map((threshold) => (
                            <div
                              key={threshold}
                              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                                passwordStrength >= threshold ? getStrengthColor() : "bg-gray-700"
                              }`}
                            />
                          ))}
                        </div>
                        <div className="text-xs text-gray-400">
                          Password strength: <span className={`font-bold ${
                            passwordStrength <= 25 ? "text-red-400" :
                            passwordStrength <= 50 ? "text-orange-400" :
                            passwordStrength <= 75 ? "text-yellow-400" :
                            "text-emerald-400"
                          }`}>{getStrengthText()}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password Field */}
                  <div className="relative">
                    <label className="block text-sm font-bold text-emerald-400 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                        </svg>
                      </div>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        onFocus={() => setFocusedField("confirmPassword")}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-12 pr-4 py-3 bg-black/50 border-2 ${
                          focusedField === "confirmPassword" 
                            ? "border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]" 
                            : "border-gray-700"
                        } rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none`}
                        placeholder="Confirm your password"
                        required
                      />
                    </div>
                    {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                      <p className="text-red-400 text-xs mt-2">Passwords do not match</p>
                    )}
                  </div>

                  {/* Terms & Conditions */}
                  <div className="flex items-start gap-3">
                    <input 
                      type="checkbox" 
                      id="terms" 
                      className="mt-1 w-4 h-4 accent-emerald-500"
                      required
                    />
                    <label htmlFor="terms" className="text-sm text-gray-400">
                      I agree to the{" "}
                      <a href="#" className="text-emerald-400 hover:text-emerald-300 underline">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="#" className="text-emerald-400 hover:text-emerald-300 underline">
                        Privacy Policy
                      </a>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-lg rounded-xl hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] transition-all duration-300 hover:scale-105 relative overflow-hidden group cursor-pointer"
                  >
                    <span className="relative z-10">Create Account</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>

                  {/* Divider */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-700"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-gray-800 text-gray-400">Or sign up with</span>
                    </div>
                  </div>

                  {/* Social Sign Up */}
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      className="py-3 px-4 bg-black/50 border-2 border-gray-700 rounded-xl text-white font-medium hover:border-emerald-500/50 hover:bg-black/70 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Google
                    </button>
                    <button
                      type="button"
                      className="py-3 px-4 bg-black/50 border-2 border-gray-700 rounded-xl text-white font-medium hover:border-emerald-500/50 hover:bg-black/70 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
                    </button>
                  </div>

                  {/* Sign In Link */}
                  <p className="text-center text-gray-400 text-sm">
                    Already have an account?{" "}
                    <button 
                      type="button"
                      onClick={handleSignInClick}
                      className="text-emerald-400 hover:text-emerald-300 font-bold underline cursor-pointer transition-colors"
                    >
                      Sign In
                    </button>
                  </p>
                </form>
              </div>
              ) : (
                // Login Form
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-2xl border-2 border-emerald-500/30 rounded-3xl p-8 shadow-[0_0_60px_rgba(16,185,129,0.3)]">
                  
                  {/* Back Button */}
                  <button
                    onClick={handleBackToSignUp}
                    aria-label="Back to sign up form"
                    className="absolute top-6 left-6 p-2 text-gray-400 hover:text-emerald-400 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                  </button>

                  {/* Login Icon */}
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl mb-4 shadow-[0_0_30px_rgba(16,185,129,0.6)]">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
                    <p className="text-gray-400">Sign in to continue your journey</p>
                  </div>

                  {/* Login Form */}
                  <form onSubmit={handleLogin} className="space-y-6 mb-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-emerald-400">Email</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                          </svg>
                        </div>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="your@email.com"
                          className="w-full pl-12 pr-4 py-3 bg-black/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                      <label className="block text-sm font-bold text-emerald-400">Password</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                          </svg>
                        </div>
                        <input
                          type="password"
                          name="password"
                          required
                          placeholder="••••••••"
                          className="w-full pl-12 pr-4 py-3 bg-black/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all"
                        />
                      </div>
                    </div>

                    {/* Forgot Password */}
                    <div className="text-right">
                      <button type="button" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
                        Forgot password?
                      </button>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-lg rounded-xl hover:shadow-[0_0_50px_rgba(16,185,129,0.7)] transition-all duration-300 hover:scale-105 relative overflow-hidden group cursor-pointer"
                    >
                      <span className="relative z-10">Sign In</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-700"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-gray-800 text-gray-400">Or continue with</span>
                    </div>
                  </div>

                  {/* Social Login */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <button type="button" className="flex items-center justify-center gap-3 px-4 py-3 bg-black/50 border-2 border-gray-700 rounded-xl hover:border-emerald-500 transition-all duration-300">
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/>
                        <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"/>
                        <path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"/>
                        <path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067Z"/>
                      </svg>
                      <span className="text-white font-medium">Google</span>
                    </button>

                    <button type="button" className="flex items-center justify-center gap-3 px-4 py-3 bg-black/50 border-2 border-gray-700 rounded-xl hover:border-emerald-500 transition-all duration-300">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span className="text-white font-medium">GitHub</span>
                    </button>
                  </div>

                  {/* Sign Up Link */}
                  <p className="text-center text-gray-400 text-sm">
                    Don't have an account?{" "}
                    <button 
                      type="button"
                      onClick={handleBackToSignUp}
                      className="text-emerald-400 hover:text-emerald-300 font-bold underline cursor-pointer transition-colors"
                    >
                      Sign Up
                    </button>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(5px);
          }
        }
      `}</style>
    </div>
  );
}
