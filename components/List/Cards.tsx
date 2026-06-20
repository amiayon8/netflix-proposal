"use client";

/* eslint-disable @next/next/no-img-element */
import { useContext } from 'react';
import Button from '../Button';
import { Genre, Media } from '../../types';
import { ModalContext } from '../../context/ModalContext';
import { Add, Play, Down, Like, Dislike } from '../../utils/icons';

interface CardsProps {
  defaultCard?: boolean;
  item: Media;
}

export default function Cards({ defaultCard = true, item }: CardsProps): React.ReactElement {
  const style = defaultCard 
    ? 'flex flex-col shrink-0 w-56 h-36 bg-card-color rounded-[0.28rem] mr-[0.3rem] transition-all duration-300 ease z-10 cursor-pointer group hover:scale-[1.45] hover:shadow-[0_0_1rem_rgba(0,0,0,0.6),0_6px_6px_rgba(0,0,0,0.5)] hover:z-20 relative'
    : 'flex flex-col shrink-0 w-56 h-[24rem] bg-card-color rounded-[0.28rem] mr-[0.3rem] transition-all duration-[320ms] ease-in-out z-10 cursor-pointer group hover:scale-[1.15] hover:shadow-[0_0_1rem_rgba(0,0,0,0.6),0_4px_4px_rgba(0,0,0,0.5)] hover:z-20 relative';
  
  const infoStyle = defaultCard 
    ? 'min-h-fit bg-secondary rounded-b-[0.28rem] hidden p-[0.4rem] text-inherit group-hover:flex group-hover:flex-col group-hover:shadow-[0_0_1rem_rgba(0,0,0,0.75),0_6px_6px_rgba(0,0,0,0.5)] absolute bottom-0 left-0 right-0 z-30'
    : 'rounded-b-[0.28rem] hidden w-full absolute bottom-0 p-[0.4rem] z-[8] group-hover:flex group-hover:flex-col bg-secondary/95';

  const posterStyle = defaultCard
    ? 'w-full h-full object-cover rounded-[0.28rem] group-hover:h-[85%] group-hover:rounded-b-none'
    : 'w-full h-full object-cover rounded-[0.28rem] group-hover:[mask-image:linear-gradient(to_bottom,var(--color-secondary)_70%,transparent_100%)]';

  const { title, poster, banner, rating, genre } = item;
  const image = defaultCard ? banner : poster;

  const { setModalData, setIsModal, setIsPlayer } = useContext(ModalContext);

  const onClick = (data: Media) => {
    setModalData(data);
    setIsModal(true);
  };

  return (
    <div className={style}>
      <img src={image} alt='img' className={posterStyle} />
      <div className="absolute top-2 left-2 z-20 w-4 h-6 pointer-events-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
        <svg viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M0 0H6V36H0V0Z" fill="#E50914" />
          <path d="M18 0H24V36H18V0Z" fill="#E50914" />
          <path d="M0 0L18 36H24L6 0H0Z" fill="#B81D24" />
        </svg>
      </div>
      <div className={infoStyle}>
        <div className='flex flex-row justify-between items-center w-full'>
          <div className='flex flex-row items-center'>
            <Button Icon={Play} rounded filled onClick={() => { setModalData(item); setIsPlayer(true); }} />
            <Button Icon={Add} rounded />
            {defaultCard && (
              <>
                <Button Icon={Like} rounded />
                <Button Icon={Dislike} rounded />
              </>
            )}
          </div>
          <Button Icon={Down} rounded onClick={() => onClick(item)} />
        </div>
        <div className='py-0.5 px-[0.3rem] text-[0.75rem]'>
          <strong className='text-white block mt-1'>{title}</strong>
          <div className='flex flex-row items-center flex-wrap mt-0.5'>
            <span className='text-green-text font-bold p-1 pl-0'>{`${rating * 10}% match`}</span>
          </div>
          {renderGenre(genre)}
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
