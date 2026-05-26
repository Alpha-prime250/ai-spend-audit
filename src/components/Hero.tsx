"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Sparkles,
  Shield,
} from "lucide-react";

const Hero = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-cyan-900/20" />

      {/* Glow Effects */}
      <div className="absolute top-40 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-black/30">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <h1 className="text-2xl font-bold">
            AI Spend Audit
          </h1>

          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">

            <a href="#">Features</a>
            <a href="#">Pricing</a>
            <a href="#">Docs</a>

          </div>

          <Link href="/audit">

            <button className="px-5 py-2 rounded-xl bg-white text-black hover:scale-105 transition">

              Run Audit

            </button>

          </Link>

        </div>

      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300 mb-8 backdrop-blur-xl">

              <Sparkles className="w-4 h-4 text-cyan-400" />

              AI Cost Optimization Platform

            </div>

            <h1 className="text-6xl lg:text-7xl font-bold leading-tight">

              Stop

              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">

                {" "}Overspending{" "}

              </span>

              on AI Tools

            </h1>

            <p className="mt-8 text-xl text-gray-400 max-w-xl">

              Audit your AI stack and uncover hidden
              savings in under 60 seconds.

            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <Link href="/audit">

                <button className="group px-7 py-4 rounded-2xl bg-white text-black font-semibold flex items-center gap-2 hover:scale-105 transition">

                  Run Free Audit

                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />

                </button>

              </Link>

              <button className="px-7 py-4 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition">

                Watch Demo

              </button>

            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-16">

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >

                <h2 className="text-4xl font-bold">
                  $2.4M+
                </h2>

                <p className="text-gray-400 mt-2">
                  AI Spend Saved
                </p>

              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >

                <h2 className="text-4xl font-bold">
                  18k+
                </h2>

                <p className="text-gray-400 mt-2">
                  Audits Completed
                </p>

              </motion.div>

            </div>

          </motion.div>

          {/* Right Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >

            <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-2xl">

              <div className="flex items-center justify-between mb-8">

                <div>

                  <p className="text-gray-400 text-sm">
                    Monthly AI Spend
                  </p>

                  <h2 className="text-5xl font-bold mt-2">
                    $4,280
                  </h2>

                </div>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">

                  <BarChart3 className="w-8 h-8 text-black" />

                </div>

              </div>

              {/* Savings */}
              <div className="rounded-2xl bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-400/20 p-6">

                <p className="text-gray-300">
                  Potential Savings
                </p>

                <h3 className="text-4xl font-bold mt-3 text-green-400">

                  $1,240/mo

                </h3>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

    </div>
  );
};

export default Hero;