import React from 'react';

const ContrastButton = () => {
  return (
    <div className="flex justify-center w-full h-12 max-w-screen-md mx-auto mb-10"> 
      <a
        href="/simu/traffic.html"
        className="
          relative
          px-6 py-2
          text-base font-medium
          bg-white text-black
          border-2 border-black
          rounded-lg
          shadow-sm
          transition-all duration-200 ease-in-out
          hover:bg-black hover:text-white hover:shadow-md
          focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2
          transform hover:scale-105 active:scale-95
          whitespace-nowrap
        "
      >
        Start Simulation
        <span className="
          absolute inset-0
          border-2 border-white
          opacity-0 hover:opacity-100
          rounded-lg
          transition-opacity duration-300
          pointer-events-none
        "></span>
      </a>
    </div>
  );
};

export default ContrastButton;