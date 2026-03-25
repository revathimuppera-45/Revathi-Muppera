import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: "Hundred Dollar Bill", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "Cybernetic Pulse (AI Gen)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "Synthwave Rider (AI Gen)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="flex flex-col items-center p-6 bg-black border-4 border-cyan-500 shadow-[8px_8px_0px_#ff00ff] w-full max-w-2xl mx-auto relative">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
        muted={isMuted}
      />
      
      <div className="text-center mb-8">
        <h3 className="text-cyan-400 font-bold text-4xl tracking-wider uppercase glitch-text" data-text={currentTrack.title}>
          {currentTrack.title}
        </h3>
        <p className="text-fuchsia-500 text-2xl uppercase tracking-widest mt-4 animate-pulse">
          &gt;&gt; AUDIO_STREAM_ACTIVE
        </p>
      </div>

      <div className="flex items-center justify-center gap-10">
        <button onClick={prevTrack} className="text-fuchsia-500 hover:text-cyan-400 transition-none">
          <SkipBack size={40} />
        </button>
        
        <button 
          onClick={togglePlay} 
          className="w-20 h-20 flex items-center justify-center bg-black border-4 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-none"
        >
          {isPlaying ? <Pause size={40} className="fill-current" /> : <Play size={40} className="fill-current ml-2" />}
        </button>
        
        <button onClick={nextTrack} className="text-fuchsia-500 hover:text-cyan-400 transition-none">
          <SkipForward size={40} />
        </button>
      </div>

      <div className="mt-8 flex items-center justify-between w-full px-4">
        <button onClick={toggleMute} className="text-cyan-400 hover:text-fuchsia-500 transition-none">
          {isMuted ? <VolumeX size={32} /> : <Volume2 size={32} />}
        </button>
        <div className="flex-1 mx-6 h-6 bg-black border-2 border-fuchsia-500 relative overflow-hidden">
          {/* Fake progress bar for aesthetics */}
          <div className={`absolute top-0 left-0 h-full bg-cyan-400 w-1/3 ${isPlaying ? 'animate-pulse' : ''}`}></div>
        </div>
      </div>
    </div>
  );
}
