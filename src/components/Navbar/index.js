import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import Image from 'next/image';
import serviceData from '/src/app/services/data/services.json';
import MobileMenu from './MobileMenu';

const Navbar = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isMegaMenuOpen, setMegaMenuOpen] = useState(false);
  const [isMobileSubMenuOpen, setMobileSubMenuOpen] = useState(false);
  const megaMenuRef = useRef(null);

  const handleMenuToggle = () => {
    setMenuOpen(!isMenuOpen);
    setMobileSubMenuOpen(false);
  };

  const handleMegaMenuToggle = () => {
    setMegaMenuOpen(!isMegaMenuOpen);
  };

  const handleMobileSubMenuToggle = () => {
    setMobileSubMenuOpen(!isMobileSubMenuOpen);
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '', label: 'Services', isMega: true },
    { path: '/packages', label: 'Packages' },
    { path: '/courses', label: 'Courses' },
    { path: '/affiliations', label: 'Affiliations' },
    { path: '/contact', label: 'Contact' },
  ];

  const closeMegaMenuAndNavigate = () => {
    setMegaMenuOpen(false);
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setMegaMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-[100] flex items-center justify-between bg-white/30 px-10 py-2 text-blue-dark backdrop-blur">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="hidden flex-1 items-center gap-10 lg:flex">
              {navItems.slice(0, 3).map((item, index) => (
                <div key={index} className="relative">
                  <Link
                    href={item.path}
                    className="font-primaryBold text-lg"
                    onClick={item.isMega ? handleMegaMenuToggle : closeMegaMenuAndNavigate}
                  >
                    {item.label}
                  </Link>
                  {item.isMega &&
                    isMegaMenuOpen && ( // Only render when menu is open
                      <div
                        ref={megaMenuRef}
                        className={`fixed left-0 top-16 h-auto w-full bg-white py-6 pl-12 shadow-lg transition-transform duration-500 ease-out ${
                          isMegaMenuOpen ? 'mega-menu-open' : 'mega-menu-closed'
                        }`}
                      >
                        <Link
                          href="/services"
                          onClick={closeMegaMenuAndNavigate}
                          className="text-lg font-semibold"
                        >
                          View All Services &rarr;
                        </Link>
                        <div className="mt-3 grid grid-cols-6 gap-6 px-4">
                          {serviceData.map((menuItem, idx) => (
                            <div key={idx} className="text-left">
                              <Link
                                href={`/main-service/${menuItem.id}`}
                                onClick={closeMegaMenuAndNavigate}
                              >
                                <h3 className="mb-2 font-primaryBold text-base">
                                  {menuItem.title}
                                </h3>
                              </Link>
                              <div className="mb-5 w-32 border-b-2 border-blue-dark"></div>
                              <Image
                                src={`/${menuItem.image}`}
                                alt={menuItem.title}
                                width={170}
                                height={170}
                                className="mb-5 h-14 w-16"
                              />
                              <div>
                                {menuItem.treatments.map((subItem, subIdx) => (
                                  <h3
                                    key={subIdx}
                                    className="py-1 text-sm font-thin text-blue-hover hover:text-blue-light"
                                  >
                                    <Link
                                      href={`/services/${subItem.slug}`}
                                      onClick={closeMegaMenuAndNavigate}
                                    >
                                      {subItem.name}
                                    </Link>
                                  </h3>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              ))}
            </div>
            <Link href="/" className="lg:flex-shrink-0" onClick={closeMegaMenuAndNavigate}>
              <Image
                src="/assets/images/IRA-Logo.png"
                alt="logo"
                width={100}
                height={50}
                priority
                className="lg:mx-auto"
                onClick={() => setMenuOpen(false)}
              />
            </Link>
            <div className="hidden flex-1 items-center justify-end gap-10 lg:flex">
              {navItems.slice(3).map((item, index) => (
                <Link
                  href={item.path}
                  key={index}
                  className="font-primaryBold text-lg"
                  onClick={closeMegaMenuAndNavigate}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <button onClick={handleMenuToggle} className="ml-auto lg:hidden">
              <FontAwesomeIcon icon={faBars} className="h-6 w-6 text-black" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isMenuOpen={isMenuOpen}
        handleMenuToggle={handleMenuToggle}
        handleMobileSubMenuToggle={handleMobileSubMenuToggle}
        closeMegaMenuAndNavigate={closeMegaMenuAndNavigate}
        isMobileSubMenuOpen={isMobileSubMenuOpen}
        navItems={navItems}
      />

      {isMegaMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={handleMegaMenuToggle} />
      )}

      <style jsx>{`
        @keyframes slideIn {
          0% {
            transform: translateY(-20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slideOut {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-10px);
            opacity: 0;
          }
        }

        .mega-menu-open {
          animation: slideIn 0.5s forwards;
        }

        .mega-menu-closed {
          animation: slideOut 0.3s forwards;
          pointer-events: none;
          display: none;
        }
      `}</style>
    </>
  );
};

export default Navbar;
