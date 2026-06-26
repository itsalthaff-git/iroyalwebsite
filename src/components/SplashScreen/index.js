'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const SplashScreen = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fadeInTimer = setTimeout(() => {
      setVisible(true);
    }, 100);

    return () => clearTimeout(fadeInTimer);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-bl from-blue-dark via-gray-100 to-blue-dark">
      <div
        className={`transition-opacity duration-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        <Image
          src="assets/images/IRA-Logo.png"
          alt="logo"
          width={340}
          height={160}
          priority
        />
      </div>
    </div>
  );
};

export default SplashScreen;
