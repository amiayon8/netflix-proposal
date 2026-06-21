"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import LoginBg from "../public/assets/loginBg.jpg";
import { ROUTES } from "../config/route";
import Link from "next/link";

const PROFILES = [
  { id: '1_month', name: '1 month', image: "/assets/profiles/1_month.jpeg" },
  { id: '3_months', name: '3 months', image: "/assets/profiles/3_months.jpeg" },
  { id: '5_months', name: '5 months', image: "/assets/profiles/5_months.jpeg" },
  { id: '7_months', name: '7 months', image: "/assets/profiles/7_months.jpeg" },
]

export default function Home(): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    const startIntro = async () => {
      try {
        videoRef.current?.play().then(() => {
          audioRef.current?.play().catch((err) => {
            console.log("Audio autoplay blocked, waiting for user interaction:", err);
            const playAudioOnInteraction = () => {
              if (audioRef.current && audioRef.current.paused) {
                audioRef.current.play().catch(() => {});
              }
              window.removeEventListener("click", playAudioOnInteraction);
              window.removeEventListener("touchstart", playAudioOnInteraction);
            };
            window.addEventListener("click", playAudioOnInteraction);
            window.addEventListener("touchstart", playAudioOnInteraction);
          });
        });
      } catch (err) {
        console.error("Autoplay blocked:", err);
      }
    };

    startIntro();
  }, []);


  return (
    <>
      {!introFinished && (
        <div
          className={`fixed inset-0 z-9999 bg-black transition-opacity duration-700 ${introFinished ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            muted
            playsInline
            onEnded={() => setIntroFinished(true)}
          >
            <source src="/assets/intro.mp4" type="video/mp4" />
          </video>

          <audio ref={audioRef}>
            <source src="/assets/intro.mp3" type="audio/mpeg" />
          </audio>
        </div>
      )}

      <div
        className={`bg-black min-h-screen flex flex-col justify-center items-center relative transition-all duration-1500 ${introFinished
          ? "opacity-100"
          : "opacity-0"
          }`}
      >
        <main className="relative flex flex-col flex-1 justify-center items-center px-4 py-10 md:py-20 w-full overflow-y-auto">
          <Image
            src={LoginBg}
            alt="background image"
            placeholder="blur"
            fill
            className="z-0 opacity-45 object-cover"
          />

          <div className="z-[100] flex flex-col items-center w-full max-w-4xl text-white">
            <h1 className="mb-8 md:mb-10 font-medium text-3xl sm:text-4xl md:text-5xl text-center">
              Who's watching?
            </h1>

            <div className="md:flex md:flex-row justify-center gap-6 md:gap-8 grid grid-cols-2 w-fit max-w-full">
              {PROFILES.map(p => (
                <Link key={p.id} href={`/browser/${p.id}`}
                  className="group flex flex-col items-center cursor-pointer"
                >
                  <div className="relative border-2 border-transparent group-hover:border-red-700 rounded-md w-24 sm:w-32 md:w-40 h-24 sm:h-32 md:h-40 overflow-hidden transition-all">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <span className="mt-2 md:mt-4 text-gray-400 group-hover:text-white text-sm sm:text-base md:text-lg text-center transition-colors">
                    {p.name}
                  </span>
                </Link>
              ))}
            </div>

            <button disabled className="hover:bg-white/5 mt-12 md:mt-16 px-6 md:px-8 py-2 border border-gray-600 text-gray-400 text-xs sm:text-sm md:text-base uppercase tracking-[2px] transition-all">
              Manage Profiles
            </button>
          </div>
        </main>
      </div>
    </>
  );
}