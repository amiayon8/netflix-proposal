"use client";

import { useContext } from 'react';
import { ModalContext } from '../context/ModalContext';
import Modal from './Modal';
import Player from './Player';

export default function GlobalOverlays() {
  const { isModal, isPlayer } = useContext(ModalContext);
  return (
    <>
      {isModal && <Modal />}
      {isPlayer && <Player />}
    </>
  );
}
