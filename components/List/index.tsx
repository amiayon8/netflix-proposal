"use client";

import { useEffect, useState } from 'react';
import Cards from './Cards';
import FeatureCard from './FeatureCards';
import axios from 'axios';
import { Media } from '../../types';

interface ListProps {
  defaultCard?: boolean;
  heading: string;
  topList?: boolean;
  endpoint: string;
}

export default function List({
  defaultCard = true,
  heading,
  topList = false,
  endpoint
}: ListProps): React.ReactElement {
  const [media, setMedia] = useState<Media[]>([]);
 
  async function getEndpoint() {
    try {
      const result = await axios.get(endpoint);
      setMedia(result.data.data);
    } catch (error) {}
  }

  useEffect(() => {
    getEndpoint();
  }, []);

  return (
    <div className='flex flex-col capitalize -mt-36 max-sm:mt-0'>
      <strong className='fluid-category-title ml-6 md:ml-12 py-[0.5rem] w-fit'>{heading}</strong>
      <div className='flex flex-row py-[3.2rem] px-6 md:px-12 lg:px-24 pb-[12.5rem] overflow-x-auto -mt-12 -ml-6 md:-ml-12 no-scrollbar max-sm:pb-[2.2rem]'>
        {media?.map((item, index) => {
          if (topList) {
            if (index < 10) {
              return <FeatureCard key={index} index={index + 1} item={item} />;
            }
          } else {
            return (
              <Cards
                key={index}
                defaultCard={defaultCard}
                item={item}
              />
            );
          }
        })}
      </div>
    </div>
  );
}
