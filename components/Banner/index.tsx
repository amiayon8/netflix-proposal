"use client";

/* eslint-disable @next/next/no-img-element */
import { useContext } from 'react';

import Button from '../Button';
import { Media } from '../../types';
import { Play, Add } from '../../utils/icons';
import { ModalContext } from '../../context/ModalContext';

const STRANGER_THINGS_MEDIA: Media = {
  id: 66732,
  title: "The Disha Archives",
  rating: 8.6,
  overview: "Every picture tells a story. Every video holds a memory. And every memory leads back to the girl who became my home. A collection of memories featuring the girl who makes every day worth remembering.",
  poster: "https://image.tmdb.org/t/p/w500/49Wk21SSCui422RjWw7e64oc1ot.jpg",
  banner: "https://images.ctfassets.net/4cd45et68cgf/22eFLVrwwwVW24C2oOSgYS/3ef0ec58e37d2d20aa3f0196aab0de0b/Stranger_Things_3_Key_Art_1_Duffer_Brothers_Netflix.jpg",
  genre: [
    { id: 18, name: "Drama" },
    { id: 10765, name: "Sci-Fi" },
    { id: 9648, name: "Mystery" }
  ]
};

export default function Banner() {
  const { setModalData, setIsModal, setIsPlayer } = useContext(ModalContext);

  const onClick = (data: Media) => {
    setModalData(data);
    setIsModal(true);
  };

  return (
    <div className="w-full h-[85vh] max-sm:h-[64vh] overflow-hidden">

      {/* Background Video */}
      <video
        src="/assets/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Optional dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="z-10 relative flex items-end w-full h-full">
        <div className="flex flex-col justify-end max-sm:justify-center self-center max-sm:self-end max-sm:mb-[0.7rem] ml-[3.5rem] max-sm:ml-[2.9rem] w-[35%] max-sm:w-[75%] max-sm:text-center [text-shadow:2px_2px_4px_rgba(0,0,0,0.45)]">

          <div className="flex max-sm:justify-center items-center gap-2 mb-2">
            <svg className="w-4 h-7" viewBox="0 0 24 36" fill="none">
              <path d="M0 0H6V36H0V0Z" fill="#E50914" />
              <path d="M18 0H24V36H18V0Z" fill="#E50914" />
              <path d="M0 0L18 36H24L6 0H0Z" fill="#B81D24" />
            </svg>
            <span className="font-semibold text-[0.65rem] text-gray-300 sm:text-xs uppercase tracking-[0.35em]">
              Series
            </span>
          </div>

          <img
            src="/assets/hero_logo.png"
            alt="Stranger Things"
            className="max-sm:mx-auto mb-3 w-[85%] max-w-[28rem] object-contain select-none"
          />

          <div className="p-[0.3rem] overflow-hidden font-normal text-gray-300 line-clamp-3 fluid-banner-synopsis">
            {STRANGER_THINGS_MEDIA.overview}
          </div>

          <div className="flex flex-row max-sm:justify-center gap-2 my-[0.4rem]">
            <Button label="Play" filled Icon={Play} onClick={() => { setModalData(STRANGER_THINGS_MEDIA); setIsPlayer(true); }} />
            <Button label="My List" Icon={Add} onClick={() => onClick(STRANGER_THINGS_MEDIA)} />
          </div>

        </div>
      </div>
    </div>
  );
}
