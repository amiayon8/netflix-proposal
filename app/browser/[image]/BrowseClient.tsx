"use client";

import List from '../../../components/List';
import Layout from '../../../components/Layout';
import Banner from '../../../components/Banner';
import React, { useContext, useEffect } from 'react';
import { ModalContext } from '../../../context/ModalContext';
import { Section } from '../../../types';

interface BrowseClientProps {
  image: string;
}

export default function BrowseClient({ image }: BrowseClientProps): React.ReactElement {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const elementId = hash.substring(1);
      const el = document.getElementById(elementId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
      }
    }
  }, []);
  return (
    <>
      <Layout profileImage={image}>
        <Banner />
        <div className='mt-10 ml-3'>
          {sections.map((item, index) => {
            const elementId = item.heading.toLowerCase().replace(/\s+/g, '-');
            return (
              <div key={index} id={elementId}>
                <List
                  heading={item.heading}
                  endpoint={item.endpoint}
                  defaultCard={item?.defaultCard}
                  topList={item?.topList}
                />
              </div>
            );
          })}
        </div>
      </Layout>
    </>
  );
}

interface CustomSection extends Section {
  id?: string;
}

const sections: CustomSection[] = [
  {
    id: 'romantic',
    heading: 'Popular on Netflix',
    endpoint: '/api/popular?type=tv',
    defaultCard: false
  },
  {
    id: 'top-10',
    heading: 'Top 10 in India Today',
    endpoint: '/api/trending?type=tv&time=day',
    topList: true
  },
  {
    id: 'trending-now',
    heading: 'Trending Now',
    endpoint: '/api/trending?type=movie&time=week',
    defaultCard: false
  },
  {
    id: 'romantic-movies',
    heading: 'Romantic',
    endpoint: '/api/discover?type=tv&genre=16',
    defaultCard: false
  },
  {
    id: 'only-on-netflix',
    heading: 'Only on Netflix',
    endpoint: '/api/discover?type=tv',
    defaultCard: false
  },
];
