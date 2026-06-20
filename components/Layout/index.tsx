"use client";

import React from 'react';
import Footer from '../Footer';
import Navbar from '../Navbar';

interface Layout {
  children?: React.ReactNode;
  profileImage?: string;
}


export default function Layout({ children, profileImage }: Layout) {
  return (
    <div className='bg-black min-h-screen text-white'>
      <Navbar profileImage={profileImage} />
      {children}
      <Footer />
    </div>
  );
}
