"use client";

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Dialog from '../Dialog';
import { Maybe } from '../../types';
import { CaretDown } from '../../utils/icons';

interface ProfileProps {
  profileImage?: string;
}

const PROFILES = [
  { id: '1_month', name: '1 month', image: "/assets/profiles/1_month.jpeg" },
  { id: '3_months', name: '3 months', image: "/assets/profiles/3_months.jpeg" },
  { id: '5_months', name: '5 months', image: "/assets/profiles/5_months.jpeg" },
  { id: '7_months', name: '7 months', image: "/assets/profiles/7_months.jpeg" },
];

export default function Profile({ profileImage }: ProfileProps): React.ReactElement {
  const [visible, setVisible] = useState<boolean>(false);
  const profileRef = useRef<Maybe<HTMLDivElement>>(null);

  const onHover = (): void => {
    setVisible(true);
  };

  const onClose = (): void => setVisible(false);

  const caretAnimation = {
    animate: visible ? 'up' : 'down',
    variants: {
      up: { rotate: 180 },
      down: { rotate: 0 }
    },
    transition: { duration: 0.2 }
  };

  const avatarSrc = profileImage
    ? `/assets/profiles/${profileImage}.jpeg`
    : '/assets/avatar.png';

  // Filter out current profile from quick switcher list
  const otherProfiles = PROFILES.filter(p => p.id !== profileImage);

  return (
    <div 
      ref={profileRef}
      className='relative flex flex-row items-center px-[0.9rem] cursor-pointer h-10' 
      onMouseOver={onHover}
      onMouseLeave={onClose}
    >
      <img src={avatarSrc} alt='user' className='mr-[0.4rem] rounded-[0.2rem] w-8 h-8 object-cover cursor-pointer hover:opacity-90 transition-opacity' />
      <motion.div {...caretAnimation}>
        <CaretDown className="text-xs text-gray-300 group-hover:text-white" />
      </motion.div>
      
      <Dialog 
        dialogRef={profileRef} 
        onClose={onClose} 
        classname='absolute top-10 right-2 w-56 bg-black/95 border border-neutral-800 rounded-md p-3 shadow-2xl z-[1000] flex flex-col gap-2' 
        visible={visible}
      >
        {/* Switch profiles list */}
        <div className="flex flex-col gap-1.5">
          {otherProfiles.map((p) => (
            <Link 
              key={p.id}
              href={`/browser/${p.id}`}
              className="flex items-center gap-3 py-1.5 px-2 hover:bg-neutral-800/60 rounded transition-colors group"
              onClick={onClose}
            >
              <img src={p.image} alt={p.name} className="w-6 h-6 rounded-sm object-cover" />
              <span className="text-xs font-normal text-gray-300 group-hover:text-white transition-colors">
                {p.name}
              </span>
            </Link>
          ))}
        </div>

        <Link 
          href="/" 
          className="text-left text-xs font-normal text-gray-300 hover:text-white hover:underline py-1 mt-1 transition-colors block pl-2"
          onClick={onClose}
        >
          Manage Profiles
        </Link>

        <hr className="border-neutral-800 my-1" />

        <Link 
          href="/" 
          className="flex items-center justify-center py-2 px-3 hover:bg-red-750 bg-neutral-900 border border-neutral-800 text-white rounded transition-all text-xs font-semibold text-center tracking-wide"
          onClick={onClose}
        >
          Sign out of Netflix
        </Link>
      </Dialog>
    </div>
  );
}
