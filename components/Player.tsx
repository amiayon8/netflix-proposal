"use client";

import React, { useContext, useEffect, useRef, useState, ChangeEvent } from 'react';
import { ModalContext } from '../context/ModalContext';

export default function Player() {
  const { isPlayer, setIsPlayer, modalData } = useContext(ModalContext);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlayer) {
      document.body.style.overflow = 'hidden';
      videoRef.current?.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isPlayer]);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
    }, 4000);
  };

  useEffect(() => {
    if (isPlayer) {
      window.addEventListener('mousemove', handleMouseMove);
      handleMouseMove();
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlayer]);

  if (!isPlayer) return null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  const seek = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(duration, videoRef.current.currentTime + seconds));
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeekChange = (e: ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const titleText = modalData?.title || "The Disha Archives";

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 bg-black z-[9999] flex items-center justify-center select-none overflow-hidden"
    >
      <video 
        ref={videoRef}
        src="/assets/hero.mp4"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
        playsInline
        className="w-full h-full object-contain cursor-pointer"
      />

      {/* Controls Overlay */}
      <div 
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/70 z-10 flex flex-col justify-between p-4 sm:p-8 transition-opacity duration-300 ease-in-out ${
          showControls ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setIsPlayer(false)}
            className="p-2 -m-2 text-white hover:opacity-80 transition-opacity"
            aria-label="Back to browse"
          >
            {/* Back Arrow SVG */}
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col w-full px-2">
          {/* Progress Slider Row */}
          <div className="w-full relative group">
            <input 
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime}
              onChange={handleSeekChange}
              className="w-full h-1 bg-neutral-600 rounded-lg appearance-none cursor-pointer outline-none relative z-20 
                         [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 
                         [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#E50914] 
                         [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full 
                         [&::-moz-range-thumb]:bg-[#E50914] [&::-moz-range-thumb]:border-0"
              style={{
                background: `linear-gradient(to right, #E50914 0%, #E50914 ${duration ? (currentTime / duration) * 100 : 0}%, #737373 ${duration ? (currentTime / duration) * 100 : 0}%, #737373 100%)`
              }}
            />
          </div>

          {/* Time Label Row (Right aligned under progress bar) */}
          <div className="flex justify-end w-full mt-1.5 mb-3">
            <span className="text-sm text-neutral-300 font-medium select-none">
              {formatTime(duration - currentTime)}
            </span>
          </div>

          {/* Controls Icons Row */}
          <div className="flex items-center justify-between w-full text-white">
            {/* Left Controls */}
            <div className="flex items-center gap-3 sm:gap-6">
              {/* Play / Pause */}
              <button onClick={togglePlay} className="hover:opacity-80 transition-opacity focus:outline-none" aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? (
                  <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              {/* Rewind 10 */}
              <button onClick={() => seek(-10)} className="hover:opacity-80 transition-opacity relative flex items-center justify-center w-7 h-7 focus:outline-none" aria-label="Rewind 10 seconds">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                <span className="absolute text-[8px] font-bold select-none mt-0.5">10</span>
              </button>

              {/* Fast Forward 10 */}
              <button onClick={() => seek(10)} className="hover:opacity-80 transition-opacity relative flex items-center justify-center w-7 h-7 focus:outline-none" aria-label="Fast Forward 10 seconds">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 12a9 9 0 1 1-9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
                <span className="absolute text-[8px] font-bold select-none mt-0.5">10</span>
              </button>

              {/* Mute / Volume */}
              <button onClick={toggleMute} className="hover:opacity-80 transition-opacity focus:outline-none" aria-label={isMuted ? "Unmute" : "Mute"}>
                {isMuted ? (
                  <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.03c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                )}
              </button>

              {/* Title Text */}
              <span className="text-[15px] font-semibold tracking-wide ml-2 truncate max-w-[70px] xs:max-w-[120px] sm:max-w-[200px] md:max-w-sm select-none text-neutral-200">
                {titleText}
              </span>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-3 sm:gap-6">
              {/* Help */}
              <button className="hidden sm:block hover:opacity-80 transition-opacity focus:outline-none" aria-label="Help">
                <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </button>

              {/* Next Episode */}
              <button className="hidden sm:block hover:opacity-80 transition-opacity focus:outline-none" aria-label="Next Episode">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                </svg>
              </button>

              {/* Episodes/Layers */}
              <button className="hidden sm:block hover:opacity-80 transition-opacity focus:outline-none" aria-label="Episodes">
                <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="12" height="12" rx="1.5" />
                  <path d="M7 17h10a1.5 1.5 0 0 0 1.5-1.5V7" />
                  <path d="M11 21h10a1.5 1.5 0 0 0 1.5-1.5V11" />
                </svg>
              </button>

              {/* Subtitles */}
              <button className="hover:opacity-80 transition-opacity focus:outline-none" aria-label="Audio and Subtitles">
                <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <line x1="8" y1="8" x2="16" y2="8" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
              </button>

              {/* Fullscreen */}
              <button onClick={toggleFullscreen} className="hover:opacity-80 transition-opacity focus:outline-none" aria-label="Fullscreen">
                <svg className="w-6 h-6 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
