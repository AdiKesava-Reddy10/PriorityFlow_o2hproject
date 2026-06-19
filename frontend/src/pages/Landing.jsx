import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, CheckCircle, BarChart3, Layers, Calendar, ChevronDown, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { token } = useAuth();
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    { q: 'Is PriorityFlow free to use?', a: 'Yes! We offer a generous free tier for individual builders and small squads of up to 5 members to manage tasks and projects.' },
    { q: 'Can I self-host the application?', a: 'PriorityFlow is cloud-first, but we offer dedicated self-hosted licenses for enterprise plans with custom single sign-on (SSO).' },
    { q: 'Does it support database exports?', a: 'Absolutely. You can export your tasks and project structures to PDF, CSV, or raw JSON formats at any time.' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-brand-500 selection:text-white">
      {/* 1. Header Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-100 dark:border-slate-900/50 py-4.5 px-6 sm:px-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-brand-500 rounded-xl text-white shadow-md shadow-brand-500/25">
            <span className="font-bold text-lg select-none">⚡</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Priority<span className="text-brand-500">Flow</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-550 dark:text-slate-400">
          <a href="#features" className="hover:text-brand-500 transition-colors">Features</a>
          <a href="#stats" className="hover:text-brand-500 transition-colors">Impact</a>
          <a href="#pricing" className="hover:text-brand-500 transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-brand-500 transition-colors">FAQs</a>
        </div>

        <div className="flex items-center gap-3">
          {token ? (
            <Link
              to="/dashboard"
              className="bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 active:scale-95"
            >
              Go to App
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-655 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white font-semibold text-sm px-4 py-2.5"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/20 active:scale-95"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative px-6 sm:px-10 py-20 lg:py-32 flex flex-col items-center text-center overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none"></div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 text-brand-600 border border-brand-100 text-xs font-bold uppercase tracking-wider mb-6 dark:bg-brand-950/20 dark:text-brand-400 dark:border-brand-900/30">
          <Sparkles size={12} className="animate-spin" />
          <span>The Future of Task Management</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.1] text-slate-900 dark:text-white">
          A SaaS Workspace built for <span className="bg-gradient-to-r from-brand-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent">Linear Speeds</span>
        </h1>
        
        <p className="text-slate-500 max-w-2xl text-lg sm:text-xl mt-6 leading-relaxed dark:text-slate-400">
          Streamline tasks, build project roadmaps, and audit activities in a modern workspace inspired by Notion, Jira, and ClickUp.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <Link
            to="/register"
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg active:scale-95 dark:bg-brand-500 dark:hover:bg-brand-600"
          >
            Start Free Workspace
          </Link>
          <a
            href="#features"
            className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold px-8 py-3.5 rounded-xl transition-all shadow-sm active:scale-95 dark:bg-slate-900 dark:border-slate-850 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Explore Features
          </a>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="px-6 sm:px-10 py-20 border-t border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Designed for high-performance squads
            </h2>
            <p className="text-slate-500 text-sm mt-3 dark:text-slate-400">
              Everything you need to prioritize work, organize lists, and measure progress metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all dark:bg-slate-900 dark:border-slate-800">
              <div className="p-3 bg-brand-50 text-brand-500 rounded-2xl w-fit mb-6 dark:bg-brand-950/30 dark:text-brand-400">
                <Layers size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Kanban & List Boards</h3>
              <p className="text-slate-550 text-sm mt-3 dark:text-slate-400 leading-relaxed">
                Toggle seamlessly between structured list tables and visual cards. Drag and update task progress instantly.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all dark:bg-slate-900 dark:border-slate-800">
              <div className="p-3 bg-indigo-50 text-indigo-500 rounded-2xl w-fit mb-6 dark:bg-indigo-950/30 dark:text-indigo-400">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Detailed Analytics</h3>
              <p className="text-slate-555 text-sm mt-3 dark:text-slate-400 leading-relaxed">
                Gain instant clarity on project execution. Track completion distributions and overdue count widgets in real time.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all dark:bg-slate-900 dark:border-slate-800">
              <div className="p-3 bg-amber-50 text-amber-500 rounded-2xl w-fit mb-6 dark:bg-amber-950/30 dark:text-amber-400">
                <Shield size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Audited Security</h3>
              <p className="text-slate-555 text-sm mt-3 dark:text-slate-400 leading-relaxed">
                Keep operations visible. The database automatically commits audit trails detailing edit actions and completions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Statistics Section */}
      <section id="stats" className="px-6 sm:px-10 py-20 bg-slate-900 text-white dark:bg-slate-905">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="text-4xl sm:text-5xl font-extrabold text-brand-400">99.9%</h4>
            <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mt-2">API Uptime Guaranteed</p>
          </div>
          <div>
            <h4 className="text-4xl sm:text-5xl font-extrabold text-brand-400">10M+</h4>
            <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mt-2">Tasks Completed</p>
          </div>
          <div>
            <h4 className="text-4xl sm:text-5xl font-extrabold text-brand-400">500k+</h4>
            <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mt-2">Active Workspaces</p>
          </div>
          <div>
            <h4 className="text-4xl sm:text-5xl font-extrabold text-brand-400">&lt;50ms</h4>
            <p className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider mt-2">Database Latency</p>
          </div>
        </div>
      </section>

      {/* 5. Pricing Cards */}
      <section id="pricing" className="px-6 sm:px-10 py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Fair prices for any scale</h2>
            <p className="text-slate-500 text-sm mt-3 dark:text-slate-400">
              Get started for free or supercharge your projects with advanced workspace allocations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="border border-slate-100 rounded-3xl p-8 bg-slate-50/50 dark:bg-slate-900/40 dark:border-slate-850 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold">Standard Free</h3>
                <p className="text-slate-400 text-xs mt-1">For single users and small side squads</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">$0</span>
                  <span className="text-slate-450 text-xs">/ month</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>Up to 5 Projects</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>Basic Kanban Boards</span>
                  </li>
                </ul>
              </div>
              <Link
                to="/register"
                className="mt-8 block text-center bg-white border border-slate-200 hover:bg-slate-50 font-semibold py-2.5 rounded-xl transition-all text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              >
                Sign Up Free
              </Link>
            </div>

            {/* Pro */}
            <div className="border-2 border-brand-500 rounded-3xl p-8 bg-white dark:bg-slate-900 flex flex-col justify-between relative shadow-lg shadow-brand-500/5">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-500 text-white rounded-full text-[10px] font-bold uppercase tracking-widest">
                Recommended
              </span>
              <div>
                <h3 className="text-lg font-bold">Workspace Pro</h3>
                <p className="text-slate-400 text-xs mt-1">For scaling startup teams</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">$12</span>
                  <span className="text-slate-450 text-xs">/ user / mo</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-405">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>Unlimited Projects & Tasks</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>Full Analytics & Recharts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>Team Assigned Roles</span>
                  </li>
                </ul>
              </div>
              <Link
                to="/register"
                className="mt-8 block text-center bg-brand-500 hover:bg-brand-600 text-white font-semibold py-2.5 rounded-xl transition-all text-sm shadow-md shadow-brand-500/20 active:scale-95"
              >
                Start Pro Trial
              </Link>
            </div>

            {/* Enterprise */}
            <div className="border border-slate-100 rounded-3xl p-8 bg-slate-50/50 dark:bg-slate-900/40 dark:border-slate-855 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold">Custom Scale</h3>
                <p className="text-slate-400 text-xs mt-1">For secure corporate teams</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold">Contact Us</span>
                </div>
                <ul className="mt-8 space-y-3.5 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>SAML Single Sign-On</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>Audit logs API integration</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle size={14} className="text-brand-500" />
                    <span>Custom Dedicated DB replicas</span>
                  </li>
                </ul>
              </div>
              <Link
                to="/register"
                className="mt-8 block text-center bg-white border border-slate-200 hover:bg-slate-50 font-semibold py-2.5 rounded-xl transition-all text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              >
                Inquire Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section id="faq" className="px-6 sm:px-10 py-20 bg-slate-50/50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-900">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm mt-3 dark:text-slate-400">Quick answers to common questions about the platform.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all dark:bg-slate-900 dark:border-slate-800"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-slate-400 transition-all duration-350 ${activeFaq === idx ? 'rotate-180 text-brand-500' : ''}`}
                  />
                </button>
                
                {activeFaq === idx && (
                  <div className="px-6 pb-5 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-50 pt-3 dark:border-slate-800/50 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Section */}
      <section id="contact" className="px-6 sm:px-10 py-20 bg-white dark:bg-slate-950">
        <div className="max-w-lg mx-auto bg-slate-50 border border-slate-100 rounded-3xl p-8 dark:bg-slate-900 dark:border-slate-800">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="text-brand-500" size={20} />
            Connect with our team
          </h3>
          <p className="text-slate-500 text-xs mt-1 dark:text-slate-405">Have feedback or custom questions? Send us a quick brief.</p>

          <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); }} className="space-y-4.5 mt-6">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white outline-none text-sm dark:bg-slate-950 dark:border-slate-800"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white outline-none text-sm dark:bg-slate-950 dark:border-slate-800"
                required
              />
            </div>
            <div>
              <textarea
                placeholder="How can we help your team?"
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white outline-none text-sm resize-none dark:bg-slate-950 dark:border-slate-800"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition-all dark:bg-brand-500 dark:hover:bg-brand-600 active:scale-95"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="border-t border-slate-100 dark:border-slate-900 py-10 px-6 text-center text-xs text-slate-450 dark:text-slate-550 bg-slate-50 dark:bg-slate-955">
        <p>© 2026 PriorityFlow Inc. All rights reserved. Designed for high speed project timelines.</p>
      </footer>
    </div>
  );
};

export default Landing;
