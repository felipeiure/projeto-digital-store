import LogoIcon from "../assets/logo-footer.svg";
import React from 'react';

function Logo() {
  return (
    <div className="flex items-center gap-2">
      {/* Ícone Rosa (o quadradinho com o >_) */}
      <div className="bg-[#C92071] w-8 h-8 rounded-md flex items-center justify-center">
        <span className="text-white font-bold text-xl">›_</span>
      </div>
      
      {/* Texto da Logo */}
      <h1 className="text-[#C92071] text-2xl font-bold tracking-tight">
        Digital Store
      </h1>
    </div>
  );
}

export default Logo;