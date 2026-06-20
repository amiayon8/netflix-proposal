"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useContext } from 'react';
import { ModalContext } from '../../context/ModalContext';
import { Play, Add, Like, Dislike } from '../../utils/icons';
import Button from '../Button';
import { Genre } from '../../types';

export default function Modal() {
  const { modalData, setIsModal, isModal, setIsPlayer } = useContext(ModalContext);
  const { title, banner, rating, overview, genre } = modalData;

  return (
    <div className='fixed flex items-center justify-center z-[500] w-screen h-screen top-0 left-0' style={{ display: isModal ? 'flex' : 'none' }}>
      <div className='w-screen h-screen bg-black/70 fixed top-0 left-0 z-[550]' onClick={() => setIsModal(false)}></div>
      <div className='bg-secondary text-white z-[600] w-[95%] sm:w-[85%] md:w-[70%] lg:w-[60%] max-h-[90vh] overflow-y-auto rounded-[0.7rem] relative shadow-2xl no-scrollbar'>
        
        {/* Banner Section */}
        <div className='relative w-full aspect-video md:h-[50vh] flex items-end'>
          <img src={banner} alt='spotlight' className='absolute top-0 left-0 w-full h-full object-cover z-0 [mask-image:linear-gradient(to_bottom,var(--color-secondary)_50%,transparent_100%)]' />
          
          <div className='absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-black/30 z-[5]' />
          
          <div className='z-10 w-full px-6 md:px-12 pb-6 flex flex-col gap-3 [text-shadow:2px_2px_4px_rgba(0,0,0,0.85)]'>
            <div className='font-bold text-xl md:text-3xl lg:text-4xl text-white'>{title}</div>
            <div className='flex flex-row items-center gap-2 flex-wrap'>
              <Button label='Play' filled Icon={Play} onClick={() => setIsPlayer(true)} />
              <Button Icon={Add} rounded />
              <Button Icon={Like} rounded />
              <Button Icon={Dislike} rounded />
            </div>
            <div className='text-green-text font-bold text-xs md:text-sm'>{rating * 10}% Match</div>
          </div>
        </div>

        {/* Close Button */}
        <div className='absolute top-4 right-4 cursor-pointer bg-black/60 hover:bg-black/80 transition-colors text-white py-1.5 px-3 rounded-full z-50 text-sm' onClick={() => setIsModal(false)}>
          &#10005;
        </div>

        {/* Info Grid */}
        <div className='flex flex-col md:flex-row gap-6 px-6 md:px-12 pb-8 pt-4'>
          <div className='flex-1 text-sm md:text-base leading-relaxed text-gray-200'>{overview}</div>
          <div className='w-full md:w-[35%] flex flex-col gap-2 text-xs md:text-sm text-neutral-400'>
            <div>
              <span className="font-semibold text-neutral-300">Genre: </span>
              {renderGenre(genre)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function renderGenre(genre: Genre[]) {
  return (
    <div className='flex flex-row items-center flex-wrap text-white'>
      {genre.map((item, index) => {
        const isLast = index === genre.length - 1;
        return (
          <div key={index} className='flex flex-row items-center flex-wrap text-white'>
            <span>&nbsp;{item.name}</span>
            {!isLast && <div>,</div>}
          </div>
        );
      })}
    </div>
  );
}
