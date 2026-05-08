"use client"

import { motion } from "framer-motion"
import { Film, Tv, PlayCircle, Star } from "lucide-react"

interface Props {
  setActiveTab: (tab: string) => void
}

export default function HomeSection({ setActiveTab }: Props) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop"
          alt="Cinema Background"
          className="w-full h-full object-cover opacity-30"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
      </div>

      {/* Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-500/10 rounded-full blur-[120px]" />

      {/* Main Content */}
      <div className="relative z-10 pt-32 px-6 pb-20">
        <div className="max-w-7xl mx-auto">

          {/* HERO */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight mb-8">
              Unlimited
              <span className="block text-[#E50914]">
                Movies & Shows
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-zinc-300 text-lg md:text-2xl leading-relaxed mb-12">
              Discover trending movies, binge-worthy TV series,
              and cinematic experiences from around the world —
              all in one place.
            </p>

            {/* CTA Button */}
            <div className="flex items-center justify-center">
              <button
                onClick={() => setActiveTab("search")}
                className="group flex items-center gap-3 bg-[#E50914] hover:bg-[#f40612] px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/40"
              >
                <PlayCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Start Exploring
              </button>
            </div>
          </motion.div>

          {/* FEATURE CARDS */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-28"
          >

            {/* Movies */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/80 to-black/80 backdrop-blur-xl p-8 transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-500/10">
              
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-red-500/0 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <Film className="w-8 h-8 text-red-500" />
                </div>

                <h3 className="text-3xl font-bold mb-4">
                  Movies
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  Explore blockbuster hits, timeless classics,
                  indie gems, and cinematic masterpieces from
                  every genre imaginable.
                </p>
              </div>
            </div>

            {/* TV Shows */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/80 to-black/80 backdrop-blur-xl p-8 transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-500/10">

              <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-red-500/0 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <Tv className="w-8 h-8 text-red-500" />
                </div>

                <h3 className="text-3xl font-bold mb-4">
                  TV Shows
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  Binge the latest trending series, thrilling dramas,
                  comedy shows, anime, and unforgettable originals.
                </p>
              </div>
            </div>

            {/* Streaming */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/80 to-black/80 backdrop-blur-xl p-8 transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-red-500/10">

              <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-red-500/0 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <PlayCircle className="w-8 h-8 text-red-500" />
                </div>

                <h3 className="text-3xl font-bold mb-4">
                  Stream Instantly
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  Watch trailers, discover recommendations,
                  and enjoy a premium cinematic streaming experience.
                </p>
              </div>
            </div>
          </motion.div>

          {/* FOOTER */}
          <div className="mt-24 text-center text-zinc-500 text-sm">
            © 2026 ChillFlix • Built for movie lovers worldwide
          </div>
        </div>
      </div>
    </div>
  )
}