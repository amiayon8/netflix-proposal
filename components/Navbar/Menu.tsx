"use client";

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Dialog from '../Dialog';
import { Maybe } from '../../types';
import { CaretDown } from '../../utils/icons';
import useDimensions from '../../hooks/useDimensions';

const browseList = ['Only On Netflix', 'Romantic', 'Trending', 'My List'];

const menuScrollMap: Record<string, string> = {
  'Only On Netflix': 'only-on-netflix',
  'Romantic': 'romantic',
  'Trending': 'trending-now',
  'My List': 'top-10'
};

export default function Menu() {
  const { isMobile, isTablet } = useDimensions();
  const menuRef = useRef<Maybe<HTMLDivElement>>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const onMenu = (): void => {
    setIsVisible(true);
  };
  const onClose = (): void => {
    setIsVisible(false);
  };

  const handleMenuClick = (item: string) => {
    const elementId = menuScrollMap[item];
    if (elementId) {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const activeProfile = window.location.pathname.startsWith('/browser/')
          ? window.location.pathname.split('/')[2]
          : '1_month';
        window.location.href = `/browser/${activeProfile}#${elementId}`;
      }
    }
  };

  const caretAnimation = {
    animate: isVisible ? 'up' : 'down',
    variants: {
      up: {
        rotate: 180
      },
      down: {
        rotate: 0
      }
    },
    transition: { duration: 0.25 }
  };

  return (
    <>
      <Image src='/assets/logo.png' alt='' width={90} height={30} className="object-contain" />
      {isTablet || isMobile ? (
        <>
          <div className='flex flex-row justify-around items-center ml-4 cursor-pointer'>
            <div className='flex flex-row justify-around items-center mx-2 max-sm:mx-[0.2rem] px-[0.3rem] py-[0.4rem] font-semibold hover:text-white-hover text-sm capitalize transition-all duration-200 ease-in cursor-pointer' onMouseOver={onMenu}>
              browse
            </div>
            <motion.div {...caretAnimation}>
              <CaretDown className="text-xs" />
            </motion.div>
          </div>
          <Dialog dialogRef={menuRef} onClose={onClose} classname='bg-secondary !opacity-70 text-white absolute top-12 py-[0.6rem] px-[0.9rem] ml-24 border-[1.5px] border-button-border cursor-pointer hover:border-white rounded' visible={isVisible}>
            {browseList.map((item, index) => (
              <div key={index} className='flex flex-row justify-around items-center mx-2 max-sm:mx-[0.2rem] px-[0.3rem] py-[0.4rem] hover:text-white-hover text-sm transition-all duration-200 ease-in cursor-pointer' onClick={() => { handleMenuClick(item); onClose(); }}>
                {item}
              </div>
            ))}
          </Dialog>
        </>
      ) : (
        <div className="flex flex-row items-center ml-4">
          {browseList.map((item, index) => (
            <div key={index} className='flex flex-row justify-around items-center mx-2 max-sm:mx-[0.2rem] px-[0.3rem] py-[0.4rem] font-medium hover:text-white-hover text-sm transition-all duration-200 ease-in cursor-pointer' onClick={() => handleMenuClick(item)}>
              {item}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
