import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center mb-8 md:mb-12">
      <h1 className="text-4xl md:text-6xl font-bold text-lamp-glow" style={{ fontFamily: "'Kalam', cursive", textShadow: "0 0 5px #FF9A3C, 0 0 15px #FF9A3C, 0 0 25px #000, 0 0 40px #000" }}>
        Idea Tinkerer's Workshop
      </h1>
      <p className="text-lg md:text-xl text-sea-teal mt-2 drop-shadow-[0_1px_1px_rgba(0,0,0,0.7)]">
        Turn your chaotic sparks of genius into structured build plans!
      </p>
    </header>
  );
};

export default Header;