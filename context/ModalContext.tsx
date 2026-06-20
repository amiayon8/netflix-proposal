"use client";

import React, { createContext, useState } from 'react';
import { Media } from '../types';

interface Modal {
  modalData: Media;
  setModalData: (item: Media) => void;
  isModal: boolean;
  setIsModal: (isModal: boolean) => void;
  isPlayer: boolean;
  setIsPlayer: (isPlayer: boolean) => void;
}

interface ModalProviderProps {
    children: React.ReactNode
}

export const ModalContext = createContext<Modal>({} as Modal);

export function ModalProvider({ children }: ModalProviderProps) {
  const [modalData, setModalData] = useState<Media>({} as Media);
  const [isModal, setIsModal] = useState<boolean>(false);
  const [isPlayer, setIsPlayer] = useState<boolean>(false);

  return (
    <ModalContext.Provider value={{ modalData, setModalData, isModal, setIsModal, isPlayer, setIsPlayer }}>
      {children}
    </ModalContext.Provider>
  );
}
