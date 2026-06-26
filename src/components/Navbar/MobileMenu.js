import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import serviceData from '/src/app/services/data/services.json';

const MobileMenu = ({
  isMenuOpen,
  handleMenuToggle,
  handleMobileSubMenuToggle,
  closeMegaMenuAndNavigate,
  isMobileSubMenuOpen,
  navItems,
}) => {
  return (
    <div
      className={`fixed inset-0 z-[60] bg-white transition-all duration-700 ${
        isMenuOpen ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="m-6 flex h-full flex-col items-center justify-center gap-6 text-xl uppercase">
        {navItems.map((item, index) => (
          <div key={index} className="relative w-full text-center">
            <Link
              href={item.path}
              className="hover:text-orange text-blue-dark"
              onClick={
                item.isMega ? handleMobileSubMenuToggle : handleMenuToggle
              }
            >
              {item.label}
            </Link>
            {item.isMega && isMobileSubMenuOpen && (
              <div className="mt-4 w-full text-center">
                <Link
                  href="/services"
                  onClick={() => {
                    closeMegaMenuAndNavigate();
                    handleMenuToggle();
                  }}
                  className="mb-4 flex justify-center text-sm font-medium text-blue-hover"
                >
                  View All Services
                </Link>
                <div className="flex flex-col items-center">
                  {serviceData.map((menuItem, idx) => (
                    <div key={idx} className="mb-4">
                      <Link
                        href={`/main-service/${menuItem.id}`}
                        onClick={() => {
                          closeMegaMenuAndNavigate();
                          handleMenuToggle();
                        }}
                        className="text-sm font-normal text-blue-hover"
                      >
                        {menuItem.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <span className="fixed bottom-10 left-0 right-0 flex justify-center">
        <FontAwesomeIcon
          icon={faXmark}
          role="banner"
          onClick={handleMenuToggle}
          className="h-6 w-6 text-black/40"
        />
      </span>
    </div>
  );
};

export default MobileMenu;
