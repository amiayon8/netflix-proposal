"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef, Suspense } from "react";
import { Notifications } from "../../utils/icons";
import useDimensions from "../../hooks/useDimensions";
import Profile from "./Profile";
import SearchBar from "./SearchBar";
import Menu from "./Menu";

const NOTIFICATIONS = [
  {
    id: 1,
    title: "New Memory",
    message: "That cute smile of yours at the coffee shop is now archived.",
    time: "2h ago",
    image: "https://image.tmdb.org/t/p/w185/em39H81XLCDgXsI7V4IcBZseEO6.jpg", // Yeh Jawaani Hai Deewani
    unread: true
  },
  {
    id: 2,
    title: "Trending Love",
    message: "My love for you has reached a new all-time high today. ❤️",
    time: "5h ago",
    image: "https://image.tmdb.org/t/p/w185/hkuN8K3S3OlVtDYxTJhuhdw26jJ.jpg", // Aashiqui 2
    unread: true
  },
  {
    id: 3,
    title: "Watch Next Recommendation",
    message: "DDLJ with the prettiest girl in the world (Yes, you!).",
    time: "1d ago",
    image: "https://image.tmdb.org/t/p/w185/tFbfCkS7q6g96wVoAu8kyr93iPm.jpg", // DDLJ
    unread: false
  },
  {
    id: 4,
    title: "System Alert",
    message: "Someone is thinking about you right now. 🌹",
    time: "2d ago",
    image: "https://image.tmdb.org/t/p/w185/nFnpQ0WaXYJszWR1P40ZF5sw0Tl.jpg", // Jab We Met
    unread: false
  }
];

interface NavbarProps {
  profileImage?: string;
}

export default function Navbar({ profileImage }: NavbarProps): React.ReactElement {
  const [isOpaque, setIsOpaque] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { isMobile } = useDimensions();
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const triggerPoint = window.innerHeight * 0.5;

      setIsOpaque(scrollY > triggerPoint);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // run once on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseOver = () => {
    if (!isMobile) {
      setShowNotifications(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setShowNotifications(false);
    }
  };

  const handleNotificationClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowNotifications(prev => !prev);
  };

  const navBackground = isOpaque
    ? "bg-secondary transition-all duration-300 ease-out flex flex-row justify-between items-center z-[100] sticky p-[0.8rem] top-0 max-sm:px-0 max-sm:py-[0.6rem]"
    : "bg-gradient-to-b from-navbar-transparent to-transparent transition-all duration-300 ease-out flex flex-row justify-between items-center z-[100] sticky p-[0.8rem] top-0 max-sm:px-0 max-sm:py-[0.6rem]";

  return (
    <motion.div
      className={`${navBackground} fixed top-0 left-0 z-10 w-full`}
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={{
        hidden: { opacity: 0, transition: { duration: 0.2 } },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      }}
    >
      <div className="flex flex-row items-center ml-12 max-sm:ml-8">
        <Menu />
      </div>

      <div className="z-50 flex flex-row items-center mr-8 max-sm:mr-[0.4rem]">
        <Suspense fallback={<div className="w-6 h-6" />}>
          <SearchBar profileImage={profileImage} />
        </Suspense>
        <div 
          ref={notificationRef}
          className="relative"
          onMouseOver={handleMouseOver}
          onMouseLeave={handleMouseLeave}
          onClick={handleNotificationClick}
        >
          <div className="relative py-2">
            <Notifications className="mx-[0.7rem] max-sm:mx-[0.3rem] text-[1.4rem] transition-all hover:-translate-y-[1px] duration-[250ms] ease-in-out cursor-pointer" />
            <span className="absolute top-1.5 right-2.5 w-2 h-2 bg-red-600 rounded-full border border-black animate-pulse" />
          </div>
          
          {showNotifications && (
            <div className="absolute right-0 top-10 w-80 bg-black/95 border border-neutral-800 rounded-md p-3 shadow-2xl z-[1000] flex flex-col gap-2 max-sm:w-72">
              <div className="text-xs font-semibold text-neutral-400 border-b border-neutral-800 pb-1.5 px-1 flex justify-between items-center">
                <span>Notifications</span>
                <span className="text-[10px] text-red-500 font-normal">2 New</span>
              </div>
              <div className="flex flex-col gap-1 max-h-80 overflow-y-auto no-scrollbar">
                {NOTIFICATIONS.map((n) => (
                  <div key={n.id} className="flex gap-3 items-start p-2 hover:bg-neutral-800/60 rounded transition-colors relative group cursor-default">
                    <img src={n.image} alt={n.title} className="w-10 h-14 rounded object-cover border border-neutral-800 shrink-0" />
                    <div className="flex flex-col gap-0.5 grow">
                      <span className="text-[11px] font-bold text-gray-100 group-hover:text-red-500 transition-colors">{n.title}</span>
                      <span className="text-[11px] font-normal text-neutral-300 leading-tight">{n.message}</span>
                      <span className="text-[10px] text-neutral-500 mt-0.5">{n.time}</span>
                    </div>
                    {n.unread && (
                      <span className="absolute top-3 right-3 w-1.5 h-1.5 bg-red-600 rounded-full" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <Profile profileImage={profileImage} />
      </div>
    </motion.div>
  );
}