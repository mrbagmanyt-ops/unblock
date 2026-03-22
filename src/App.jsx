/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, X, Maximize2, Search, TrendingUp, Grid, List } from 'lucide-react';
import gamesData from './games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  const [isGameLoaded, setIsGameLoaded] = useState(false);
  const [showPlayOverlay, setShowPlayOverlay] = useState(true);

  const filteredGames = gamesData.filter(game => 
    game.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-accent selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-bg/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSelectedGame(null)}>
            <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center">
              <Gamepad2 className="text-black w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tighter hidden sm:block">
              UNBLOCKED<span className="text-brand-accent">GAMES</span>
            </h1>
          </div>

          <div className="flex-1 max-w-md mx-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-brand-accent transition-colors" />
              <input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="p-3 hover:bg-white/5 rounded-lg transition-colors text-white/60 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              {viewMode === 'grid' ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section (only if no game selected) */}
        {!selectedGame && !searchQuery && (
          <section className="mb-12">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-accent/20 to-transparent border border-white/10 p-8 md:p-12">
              <div className="relative z-10 max-w-2xl">
                <div className="flex items-center gap-2 text-brand-accent mb-4">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Trending Now</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Play the Best Games, <br />
                  <span className="text-brand-accent">Anywhere.</span>
                </h2>
                <p className="text-white/60 text-lg mb-8">
                  Access a curated collection of web-based games that bypass restrictions. 
                  No downloads, no installs, just pure fun.
                </p>
                <button 
                  onPointerDown={() => setSelectedGame(gamesData[0])}
                  onClick={() => setSelectedGame(gamesData[0])}
                  className="relative z-30 bg-brand-accent text-black font-bold px-8 py-4 rounded-xl active:scale-95 transition-transform cursor-pointer touch-manipulation"
                >
                  Play Featured Game
                </button>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-l from-brand-bg to-transparent" />
                <img 
                  src="https://picsum.photos/seed/gaming/800/600" 
                  alt="Hero" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>
        )}

        {/* Games Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              {searchQuery ? `Search results for "${searchQuery}"` : 'All Games'}
              <span className="text-xs font-normal text-white/40 bg-white/5 px-2 py-1 rounded-md">
                {filteredGames.length}
              </span>
            </h3>
          </div>

          <div className={
            viewMode === 'grid' 
              ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
              : "flex flex-col gap-2"
          }>
            {filteredGames.map((game) => (
              <motion.div
                key={game.id}
                layoutId={game.id}
                onPointerDown={() => setSelectedGame(game)}
                onClick={() => setSelectedGame(game)}
                className={`
                  cursor-pointer group relative overflow-hidden touch-manipulation
                  ${viewMode === 'grid' 
                    ? "bg-brand-card rounded-xl border border-white/5 md:hover:border-brand-accent/50 transition-all" 
                    : "bg-brand-card/50 md:hover:bg-brand-card rounded-lg border border-white/5 p-3 flex items-center gap-4"}
                `}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={viewMode === 'grid' ? "aspect-video overflow-hidden" : "w-16 h-16 rounded-md overflow-hidden shrink-0"}>
                  <img
                    src={game.thumbnail}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={viewMode === 'grid' ? "p-3" : "flex-1"}>
                  <h4 className="font-medium text-sm group-hover:text-brand-accent transition-colors truncate">
                    {game.title}
                  </h4>
                  {viewMode === 'list' && (
                    <p className="text-xs text-white/40">Web Game</p>
                  )}
                </div>
                {viewMode === 'grid' && (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center scale-75 group-hover:scale-100 transition-transform">
                      <Gamepad2 className="text-black w-6 h-6" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Game Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedGame(null);
                setShowPlayOverlay(true);
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-sm touch-none"
          >
            <motion.div
              className="bg-brand-bg w-full max-w-6xl h-full max-h-[90vh] rounded-3xl overflow-hidden border border-white/10 flex flex-col shadow-2xl shadow-brand-accent/10"
            >
              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-brand-card">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center">
                    <Gamepad2 className="text-brand-accent w-5 h-5" />
                  </div>
                  <h2 className="font-bold text-lg">{selectedGame.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      const iframe = document.querySelector('iframe');
                      if (iframe) iframe.src = iframe.src;
                    }}
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
                    title="Refresh game"
                  >
                    <TrendingUp className="w-5 h-5 rotate-90" /> {/* Using TrendingUp as a refresh icon for now */}
                  </button>
                  <a 
                    href={selectedGame.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
                    title="Open in new tab"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </a>
                  <button
                    onClick={() => {
                      setSelectedGame(null);
                      setShowPlayOverlay(true);
                    }}
                    className="p-3 hover:bg-red-500/20 hover:text-red-500 rounded-lg transition-colors text-white/60 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 bg-black relative overflow-hidden">
                {showPlayOverlay ? (
                  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-brand-card/90 backdrop-blur-sm p-6 text-center">
                    <div className="w-20 h-20 bg-brand-accent rounded-full flex items-center justify-center mb-6 shadow-lg shadow-brand-accent/20 animate-pulse">
                      <Gamepad2 className="text-black w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{selectedGame.title}</h2>
                    <p className="text-white/60 mb-8 max-w-xs mx-auto">
                      Tap the button below to start the game.
                    </p>
                    <button 
                      onPointerDown={() => setShowPlayOverlay(false)}
                      onClick={() => setShowPlayOverlay(false)}
                      className="bg-brand-accent text-black font-bold px-10 py-4 rounded-xl active:scale-95 transition-transform shadow-lg shadow-brand-accent/20 touch-manipulation cursor-pointer"
                    >
                      PLAY NOW
                    </button>
                    <div className="mt-8">
                      <a 
                        href={selectedGame.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/40 hover:text-brand-accent text-sm underline flex items-center gap-2"
                      >
                        <Maximize2 className="w-4 h-4" />
                        Open in full screen (New Tab)
                      </a>
                    </div>
                  </div>
                ) : (
                  <iframe
                    src={selectedGame.url}
                    title={selectedGame.title}
                    className="w-full h-full border-0 absolute inset-0"
                    allow="autoplay; fullscreen; keyboard; gamepad; accelerometer; gyroscope; pointer-lock"
                    sandbox="allow-scripts allow-popups allow-forms allow-same-origin allow-popups-to-escape-sandbox allow-downloads allow-storage-access-by-user-activation"
                    scrolling="no"
                  />
                )}
              </div>

              <div className="p-4 bg-brand-card border-t border-white/10 flex items-center justify-between text-xs text-white/40">
                <div className="flex items-center gap-4">
                  <span className="hidden md:inline">Press ESC to exit full screen</span>
                  <span className="w-1 h-1 bg-white/20 rounded-full hidden md:inline" />
                  <a 
                    href={selectedGame.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-accent hover:underline font-bold bg-brand-accent/10 px-3 py-1 rounded-full"
                  >
                    Not loading? Open in new tab
                  </a>
                  <span className="w-1 h-1 bg-white/20 rounded-full" />
                  <span>Game source: {new URL(selectedGame.url).hostname}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded bg-white/5">v1.0.0</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center">
              <Gamepad2 className="text-white/60 w-5 h-5" />
            </div>
            <span className="font-bold tracking-tighter text-white/60">
              UNBLOCKED<span className="text-white/40">GAMES</span>
            </span>
          </div>
          
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Contact</a>
          </div>

          <p className="text-xs text-white/20">
            © 2026 Unblocked Games Hub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
