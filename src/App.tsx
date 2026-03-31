/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-digital screen-tear relative">
      <div className="bg-noise" />
      
      <main className="relative z-10 container mx-auto px-4 py-8 h-screen flex flex-col items-center justify-between">
        {/* Header */}
        <header className="text-center w-full border-b-4 border-fuchsia-500 pb-4 mb-4">
          <h1 
            className="text-6xl md:text-8xl font-black tracking-tighter glitch-text text-cyan-400"
            data-text="SYS.SNAKE_PROTOCOL"
          >
            SYS.SNAKE_PROTOCOL
          </h1>
          <p className="text-fuchsia-500 text-2xl mt-2 tracking-[0.5em]">
            STATUS: ACTIVE // OVERRIDE_ENGAGED
          </p>
        </header>

        {/* Game Area */}
        <div className="flex-grow flex items-center justify-center w-full">
          <SnakeGame />
        </div>

        {/* Footer / Music Player */}
        <footer className="w-full flex justify-center pt-4 border-t-4 border-cyan-400 mt-4">
          <MusicPlayer />
        </footer>
      </main>

      {/* Scanlines */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
    </div>
  );
}

