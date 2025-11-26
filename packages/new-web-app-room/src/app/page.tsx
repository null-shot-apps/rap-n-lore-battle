'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900 overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Graffiti-style decorative elements */}
      <div className="absolute top-10 left-10 text-6xl font-black text-cyan-400 opacity-10 transform -rotate-12 select-none">
        YO!
      </div>
      <div className="absolute bottom-20 right-20 text-4xl font-black text-pink-400 opacity-10 transform rotate-12 select-none">
        BATTLE
      </div>
      <div className="absolute top-1/3 right-10 text-3xl font-black text-yellow-400 opacity-10 transform -rotate-45 select-none">
        FLOW
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        {/* Main Title */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-4 bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent animate-pulse">
            RAP BATTLE
          </h1>
          <div className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-wider">
            STORY SHOWDOWN
          </div>
          <div className="text-lg text-gray-300 font-medium">
            Drop bars, tell tales, claim victory
          </div>
        </div>

        {/* Battle Mode Buttons */}
        <div className={`flex flex-col sm:flex-row gap-8 mb-12 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link href="/multiplayer" className="group">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 p-1 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/25">
              <div className="relative bg-black rounded-xl px-8 py-6 text-center min-w-[280px] group-hover:bg-gray-900 transition-colors duration-300">
                <div className="text-3xl font-black text-cyan-400 mb-2 group-hover:text-cyan-300">
                  🎤 MULTIPLAYER
                </div>
                <div className="text-lg font-bold text-white mb-1">
                  BATTLE
                </div>
                <div className="text-sm text-gray-400">
                  Face off with friends
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              </div>
            </div>
          </Link>

          <Link href="/ai-battle" className="group">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 p-1 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-pink-500/25">
              <div className="relative bg-black rounded-xl px-8 py-6 text-center min-w-[280px] group-hover:bg-gray-900 transition-colors duration-300">
                <div className="text-3xl font-black text-pink-400 mb-2 group-hover:text-pink-300">
                  🤖 BATTLE THE AI
                </div>
                <div className="text-lg font-bold text-white mb-1">
                  SOLO MODE
                </div>
                <div className="text-sm text-gray-400">
                  Challenge the machine
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              </div>
            </div>
          </Link>
        </div>

        {/* Features */}
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center p-6 rounded-xl bg-black/30 backdrop-blur-sm border border-gray-700/50">
            <div className="text-2xl mb-2">🎯</div>
            <div className="text-white font-bold mb-1">Smart Judging</div>
            <div className="text-gray-400 text-sm">AI judges creativity, flow, and punchlines</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-black/30 backdrop-blur-sm border border-gray-700/50">
            <div className="text-2xl mb-2">🔥</div>
            <div className="text-white font-bold mb-1">Hype Commentary</div>
            <div className="text-gray-400 text-sm">Get pumped with live battle commentary</div>
          </div>
          <div className="text-center p-6 rounded-xl bg-black/30 backdrop-blur-sm border border-gray-700/50">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-white font-bold mb-1">Real-time Battles</div>
            <div className="text-gray-400 text-sm">Instant responses and live scoring</div>
          </div>
        </div>

        {/* Footer */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-gray-500 text-sm">
            Ready to drop some fire? Choose your battle mode above!
          </div>
        </div>
      </div>
    </div>
  );
}

