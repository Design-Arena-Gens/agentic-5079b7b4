'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
              transform: `translateY(${scrollY * 0.3}px)`,
            }}
          />

          {/* Floating Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-prism-yellow/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-prism-cyan/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect glass-border mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-prism-cyan rounded-full animate-pulse" />
            <span className="text-sm text-zinc-400 tracking-wide">AI-POWERED PHOTO INTELLIGENCE</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6 leading-none">
            Share with
            <br />
            <span className="text-gradient-yellow">Intelligence</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Prism uses AI to understand your photos, organize memories automatically, and share them with the people who matter most.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-prism-yellow text-void-black font-semibold rounded-full hover:glow-yellow transition-all duration-300 text-lg tracking-tight">
              Start Free Trial
            </button>
            <button className="px-8 py-4 glass-effect glass-border text-white font-semibold rounded-full hover:bg-white/5 transition-all duration-300 text-lg tracking-tight">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-12 mt-16 text-center">
            <div>
              <div className="text-4xl font-bold text-prism-yellow mb-2">2M+</div>
              <div className="text-sm text-zinc-400 tracking-wide">PHOTOS PROCESSED</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-prism-cyan mb-2">99.9%</div>
              <div className="text-sm text-zinc-400 tracking-wide">AI ACCURACY</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-prism-pink mb-2">500K+</div>
              <div className="text-sm text-zinc-400 tracking-wide">ACTIVE USERS</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-zinc-400 tracking-widest">SCROLL</span>
          <div className="w-0.5 h-12 bg-gradient-to-b from-zinc-400 to-transparent" />
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Intelligence Built-In
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Advanced AI features that work silently in the background, making your photo experience seamless.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="group p-8 rounded-2xl glass-effect glass-border hover:bg-white/5 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-prism-pink/10 flex items-center justify-center mb-6 group-hover:glow-pink transition-all duration-300">
                <svg className="w-7 h-7 text-prism-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">Face ID Recognition</h3>
              <p className="text-zinc-400 leading-relaxed">
                Automatically tag friends and family. Our AI learns faces with privacy-first technology.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-2xl glass-effect glass-border hover:bg-white/5 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-prism-cyan/10 flex items-center justify-center mb-6 group-hover:glow-cyan transition-all duration-300">
                <svg className="w-7 h-7 text-prism-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">Smart Organization</h3>
              <p className="text-zinc-400 leading-relaxed">
                Photos organized by context, location, and moment. Find anything instantly with natural language.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-2xl glass-effect glass-border hover:bg-white/5 transition-all duration-300">
              <div className="w-14 h-14 rounded-full bg-prism-yellow/10 flex items-center justify-center mb-6 group-hover:glow-yellow transition-all duration-300">
                <svg className="w-7 h-7 text-prism-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">Privacy Shield</h3>
              <p className="text-zinc-400 leading-relaxed">
                End-to-end encryption. Your photos, your rules. AI processing happens on your device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Processing Showcase */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Visual Demo */}
            <div className="relative">
              <div className="aspect-square rounded-2xl glass-effect glass-border p-8 relative overflow-hidden">
                {/* Simulated AI Processing */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    {/* Center Circle */}
                    <div className="absolute inset-0 rounded-full glass-effect glass-border flex items-center justify-center">
                      <svg className="w-20 h-20 text-prism-cyan animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>

                    {/* Orbiting Elements */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-prism-pink/20 glass-border flex items-center justify-center animate-bounce">
                      <span className="text-xs font-bold text-prism-pink">FACES</span>
                    </div>
                    <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-16 h-16 rounded-full bg-prism-yellow/20 glass-border flex items-center justify-center animate-bounce delay-300">
                      <span className="text-xs font-bold text-prism-yellow">TAGS</span>
                    </div>
                    <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-16 h-16 rounded-full bg-prism-cyan/20 glass-border flex items-center justify-center animate-bounce delay-700">
                      <span className="text-xs font-bold text-prism-cyan">SCENE</span>
                    </div>
                  </div>
                </div>

                {/* Processing Indicator */}
                <div className="absolute bottom-8 left-8 right-8 p-4 rounded-full glass-effect glass-border">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-prism-cyan rounded-full animate-pulse" />
                    <span className="text-sm text-zinc-400">Processing 47 photos...</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
                AI That Sees
                <br />
                What You See
              </h2>
              <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
                Our neural networks understand context, emotion, and composition. Search for "sunset beach" or "mom smiling" and watch the magic happen.
              </p>

              {/* Feature List */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-prism-yellow/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-prism-yellow" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Object & Scene Recognition</h4>
                    <p className="text-zinc-400 text-sm">Identifies thousands of objects, places, and activities</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-prism-cyan/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-prism-cyan" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Natural Language Search</h4>
                    <p className="text-zinc-400 text-sm">Type what you're thinking, find what you're looking for</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-prism-pink/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-prism-pink" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Memory Clustering</h4>
                    <p className="text-zinc-400 text-sm">Automatically groups photos into meaningful collections</p>
                  </div>
                </div>
              </div>

              <button className="px-8 py-4 glass-effect glass-border text-white font-semibold rounded-full hover:bg-white/5 transition-all duration-300">
                Explore AI Features →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="relative py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Trusted by Creators
            </h2>
            <p className="text-xl text-zinc-400">Join thousands who've upgraded their photo game</p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Alex Chen", role: "Travel Photographer", quote: "Prism's AI understands my workflow better than I do. It's like having a personal photo assistant." },
              { name: "Sarah Johnson", role: "Content Creator", quote: "The face recognition is scary accurate. I can find any photo of my friends in seconds." },
              { name: "Marcus Williams", role: "Event Planner", quote: "Managing 10,000+ photos per event used to be a nightmare. Now it's effortless." }
            ].map((testimonial, i) => (
              <div key={i} className="p-8 rounded-2xl glass-effect glass-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-prism-yellow" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-zinc-400">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-16 rounded-2xl glass-effect glass-border relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-prism-yellow/20 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
                Ready to Experience
                <br />
                <span className="text-gradient-yellow">The Future?</span>
              </h2>
              <p className="text-xl text-zinc-400 mb-10">
                Start your free 14-day trial. No credit card required.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-10 py-5 bg-prism-yellow text-void-black font-bold rounded-full hover:glow-yellow transition-all duration-300 text-lg">
                  Get Started Free
                </button>
                <button className="px-10 py-5 glass-border text-white font-semibold rounded-full hover:bg-white/5 transition-all duration-300 text-lg">
                  Talk to Sales
                </button>
              </div>

              <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm text-zinc-400">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-prism-cyan" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-prism-cyan" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-prism-cyan" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/5 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-3xl font-bold text-gradient-yellow mb-4">PRISM</div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                The intelligent AI photo-sharing platform built for the future.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Download</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-zinc-400">© 2024 Prism. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
