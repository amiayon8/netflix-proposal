"use client";

import { useState, useRef, ChangeEvent, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';

import useExternalClick from '../../hooks/useExternalClick';
import { Search } from '../../utils/icons';
import useDimensions from '../../hooks/useDimensions';
import { Maybe } from '../../types';

interface SearchBarProps {
  profileImage?: string;
}

export default function SearchBar({ profileImage }: SearchBarProps): React.ReactElement {
  const searchRef = useRef<Maybe<HTMLDivElement>>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const [isSearch, setIsSearch] = useState<boolean>(!!query);
  const [searchInput, setSearchInput] = useState<string>(query);
  const { isMobile } = useDimensions();

  useEffect(() => {
    setSearchInput(query);
    if (query) {
      setIsSearch(true);
    }
  }, [query]);

  const onSearchActive = (): void => {
    setIsSearch(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };
  
  useExternalClick(searchRef, () => {
    if (!searchInput) {
      setIsSearch(false);
    }
  });

  const onSearchQuery = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const val = target.value;
    setSearchInput(val);
    if (val.trim()) {
      router.push(`/search?q=${encodeURIComponent(val)}&profile=${profileImage || '1_month'}`);
    } else {
      router.push(`/browser/${profileImage || '1_month'}`);
    }
  };

  return (
    <div ref={searchRef} className='flex flex-row items-center cursor-pointer'>
      <motion.div
        className='bg-secondary border border-white-hover flex flex-row items-center text-[0.9rem] px-2 rounded overflow-hidden'
        initial='hidden'
        animate={isSearch ? 'visible' : 'hidden'}
        transition={{ duration: 0.45 }}
        variants={{
          visible: {
            opacity: 1,
            width: isMobile ? 120 : 250
          },
          hidden: {
            opacity: 0,
            width: 0
          }
        }}>
        <Search className='text-[1.4rem] mr-1 cursor-pointer max-sm:mr-0.5' />
        <input
          ref={inputRef}
          type='text'
          className='p-[0.4rem] outline-none rounded-none bg-transparent text-white border-none max-sm:w-[90%] max-sm:overflow-hidden max-sm:p-[0.3rem]'
          value={searchInput}
          onChange={onSearchQuery}
          placeholder='Titles, people, genres'
        />
      </motion.div>
      {!isSearch && <Search className='text-[1.4rem] mx-[0.7rem] cursor-pointer transition-all duration-[250ms] ease-in-out max-sm:mx-[0.3rem] hover:-translate-y-[1px]' onClick={onSearchActive} />}
    </div>
  );
}
