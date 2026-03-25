import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-cyan-400 font-sans selection:bg-fuchsia-500 selection:text-black flex flex-col relative overflow-hidden">
      <div className="static-noise"></div>
      <div className="scanlines"></div>

      {/* Header */}
      <header className="relative z-10 p-6 text-center border-b-4 border-fuchsia-500 bg-black">
        <h1 className="text-6xl md:text-8xl font-black uppercase glitch-text" data-text="SYSTEM.SNAKE_BEATS">
          SYSTEM.SNAKE_BEATS
        </h1>
        <p className="text-fuchsia-500 mt-4 tracking-widest text-2xl md:text-3xl uppercase animate-pulse">
          &gt;&gt; INITIALIZING PROTOCOL...
        </p>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 gap-8">
        <SnakeGame />
      </main>

      {/* Footer / Music Player */}
      <footer className="relative z-10 p-6 w-full mt-auto border-t-4 border-cyan-500 bg-black">
        <MusicPlayer />
      </footer>
    </div>
  );
}
