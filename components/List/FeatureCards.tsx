"use client";

/* eslint-disable @next/next/no-img-element */
import Button from '../Button';
import { useContext, useState } from 'react';
import { Genre, Media } from '../../types';
import { ModalContext } from '../../context/ModalContext';
import { Add, Play, Down, Like, Dislike } from '../../utils/icons';

interface FeatureCardProps {
  index: number;
  item: Media;
}

export default function FeatureCard({ index, item }: FeatureCardProps): React.ReactElement {
  const { title, poster, banner, rating, genre } = item;
  const [image, setImage] = useState<string>(poster);

  const { setModalData, setIsModal, setIsPlayer } = useContext(ModalContext);

  const onClick = (data: Media) => {
    setModalData(data);
    setIsModal(true);
  };

  const onHover = () => {
    setImage(banner);
  };

  const onMouseOut = () => {
    setImage(poster);
  };

  return (
    <div className='flex flex-row items-center mr-10 ml-2 overflow-visible w-44 -my-14 relative'>
      <div className='text-[13rem] font-black [-webkit-text-stroke:5px_#7c7c7c] [-webkit-text-fill-color:black] mr-[-2rem] mb-[1.4rem] p-0 cursor-pointer select-none leading-none z-0'>{index}</div>

      <div className='flex flex-col shrink-0 w-[7.2rem] h-40 bg-card-color rounded-r-[0.28rem] mr-2 transition-all duration-300 ease z-10 cursor-pointer group hover:scale-[1.6] hover:w-56 hover:h-36 hover:rounded-[0.28rem] hover:z-20 hover:shadow-[0_0_1rem_rgba(0,0,0,0.6),0_6px_6px_rgba(0,0,0,0.5)] relative'>
        <img src={image} alt='img' className='w-full h-full object-cover rounded-r-[0.28rem] group-hover:h-[85%] group-hover:rounded-tl-[0.28rem] group-hover:rounded-br-none' onMouseOver={onHover} onMouseOut={onMouseOut} />

        <div className="absolute top-2 left-2 z-20 w-3 h-5 pointer-events-none drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.85)] group-hover:w-4 group-hover:h-6 transition-all">
          <svg viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M0 0H6V36H0V0Z" fill="#E50914" />
            <path d="M18 0H24V36H18V0Z" fill="#E50914" />
            <path d="M0 0L18 36H24L6 0H0Z" fill="#B81D24" />
          </svg>
        </div>

        <div className='min-h-fit bg-secondary rounded-b-[0.28rem] hidden p-[0.4rem] text-inherit group-hover:flex group-hover:flex-col group-hover:shadow-[0_0_1rem_rgba(0,0,0,0.75),0_6px_6px_rgba(0,0,0,0.5)] absolute bottom-0 left-0 right-0 z-30'>
          <div className='flex flex-row justify-between items-center w-full'>
            <div className='flex flex-row items-center'>
              <Button Icon={Play} rounded filled onClick={() => { setModalData(item); setIsPlayer(true); }} />
              <Button Icon={Add} rounded />
              <Button Icon={Like} rounded />
              <Button Icon={Dislike} rounded />
            </div>
             <Button Icon={Down} rounded onClick={() => onClick(item)} />
          </div>
          <div className='py-0.5 px-[0.3rem] text-[0.75rem]'>
            <strong className='text-white block mt-1'>{title}</strong>
            <div className='flex flex-row items-center flex-wrap mt-0.5'>
              <span className='text-green-text font-bold p-1 pl-0'>{rating * 10}% Match</span>
            </div>
            {renderGenre(genre)}
          </div>
        </div>
      </div>
    </div>
  );
}

function renderGenre(genre: Genre[]) {
  return (
    <div className='flex flex-row items-center flex-wrap mt-0.5'>
      {genre.map((item, index) => {
        const isLast = index === genre.length - 1;
        return (
          <div key={index} className='flex flex-row items-center flex-wrap'>
            <span className='font-normal text-gray-300'>{item.name}</span>
            {!isLast && <div className='text-button-border px-[0.3rem]'>&bull;</div>}
          </div>
        );
      })}
    </div>
  );
}
