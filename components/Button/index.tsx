"use client";

import { IconType } from 'react-icons';

interface ButtonProps {
  filled?: boolean;
  label?: string;
  Icon: IconType;
  rounded?: boolean;
  onClick?: () => void;
}

export default function Button(props: ButtonProps): React.ReactElement {
  const { filled, label, Icon, rounded, onClick } = props;

  let btnClass = '';
  let iconClass = '';

  if (!rounded) {
    // Standard button
    const bgAndText = filled ? 'bg-white text-black' : 'bg-[#6d6d6db3] text-white';
    btnClass = `z-10 w-fit py-[0.7rem] px-[1.8rem] rounded-[0.3rem] cursor-pointer flex flex-row justify-center items-center m-[0.4rem] outline-none border-none hover:opacity-80 transition-opacity max-sm:py-[0.5rem] max-sm:px-[1.2rem] ${bgAndText}`;
    iconClass = 'fluid-button-icon';
  } else if (filled) {
    // Rounded filled button
    btnClass = 'z-10 text-black p-[0.4rem] rounded-full cursor-pointer flex flex-row h-min justify-center items-center m-[0.2rem] outline-none border-none w-min hover:opacity-80 transition-opacity bg-white';
    iconClass = 'text-base';
  } else {
    // Rounded outline button
    btnClass = 'z-10 bg-button-round p-[0.3rem] rounded-full cursor-pointer w-min h-min flex flex-row justify-center items-center m-[0.2rem] outline-none border-[2.2px] border-button-border text-white hover:border-white transition-colors';
    iconClass = 'text-base';
  }

  return (
    <button className={btnClass} onClick={onClick}>
      <Icon className={iconClass} />
      {!rounded && <span className="font-bold ml-[0.8rem] fluid-button-label max-sm:ml-[0.6rem]">{label}</span>}
    </button>
  );
}
