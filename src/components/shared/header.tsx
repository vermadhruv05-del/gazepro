import Container from "../container";
import logo from "@/assets/footer-logo.svg";
import Phone from "@/assets/phone.svg";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import IconButton from "./button/icon-button";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const navItemBase =
  "flex items-center gap-[7.5px] px-[21.75px] py-[5.5px] text-base font-normal rounded-full transition";

interface NavItemProps {
  to: string;
  label: string;
}

interface DropdownItem {
  name: string;
  path: string;
}

interface DropdownNavItemProps {
  label: string;
  items: DropdownItem[];
  isActive: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ to, label }) => (
  <li>
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${navItemBase} ${isActive ? "bg-white text-black" : "text-white"}`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`w-1.25 h-1.25 rounded-full ${isActive ? "bg-black" : "bg-white"
              }`}
          />
          {label}
        </>
      )}
    </NavLink>
  </li>
);

const DropdownNavItem: React.FC<DropdownNavItemProps> = ({
  label,
  items,
  isActive,
}) => (
  <li className="relative group">
    <div
      className={`${navItemBase} cursor-pointer ${isActive ? "bg-white text-black" : "text-white"
        }`}
    >
      <span
        className={`w-1.25 h-1.25 rounded-full ${isActive ? "bg-black" : "bg-white"
          }`}
      />
      {label}
    </div>

    <ul
      className="absolute top-full left-0 mt-2 text-nowrap w-fit rounded-xl bg-white shadow-lg overflow-hidden
                 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
    >
      {items?.map((item) => (
        <li key={item?.path}>
          <NavLink
            to={item?.path}
            className={({ isActive }) =>
              `block px-4 py-2 text-sm ${isActive
                ? "bg-(--primary-green) text-white"
                : "text-black hover:bg-black/10"
              }`
            }
          >
            {item?.name}
          </NavLink>
        </li>
      ))}
    </ul>
  </li>
);

const Header: React.FC = () => {
  const { pathname } = useLocation();
  // const [showHeader, setShowHeader] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navigate = useNavigate();

  const [showHeader, setShowHeader] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // useEffect(() => {
  //   if (menuOpen) {
  //     document.body.style.overflow = "hidden";
  //     document.body.style.position = "fixed";
  //     document.body.style.width = "100%";
  //   } else {
  //     document.body.style.overflow = "auto";
  //     document.body.style.position = "static";
  //   }

  //   return () => {
  //     document.body.style.overflow = "auto";
  //     document.body.style.position = "static";
  //   };
  // }, [menuOpen]);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setShowHeader(window.scrollY === 0);
  //   };
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }

      // Add background after 1vh scroll
      const threshold = window.innerHeight * 0.01;
      setScrolled(currentScrollY > threshold);

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);


  const navItems: NavItemProps[] = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
  ];

  const servicesItems: DropdownItem[] = [
    {
      name: "Influencer Marketing 360°",
      path: "/services/imc",
    },
    { name: "Gaze Pro Talent", path: "/services/tm" },
    { name: "Brand content & IP Production", path: "/services/bcm" },
  ];

  const isServicesActive = pathname.startsWith("/services");

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const scrollToContact = () => {
    const section = document.getElementById("contact");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate("/", { state: { scrollTo: "contact" } });
    }
  };

  return (
    <>
      <header
        className={` left-0 right-0 z-50 fixed transition-all duration-300
        ${showHeader ? "translate-y-0" : "-translate-y-full"}
        ${scrolled ? "bg-black/70 backdrop-blur-lg shadow-md" : "bg-transparent"}
        `}
      >
        <Container className="py-5.25 flex justify-between items-center w-full">
          <Link to="/" className="max-w-46.25 aspect-[185/25.5]">
            <img
              src={logo}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </Link>
          <ul className="hidden lg:flex gap-[11.25px] border border-white rounded-[32px] bg-(--primary-green)/50 backdrop-blur-md p-1.25">
            {navItems?.map((item) => (
              <NavItem key={item?.to} to={item?.to} label={item?.label} />
            ))}

            <DropdownNavItem
              label="Services"
              items={servicesItems}
              isActive={isServicesActive}
            />
          </ul>
          <div className="hidden lg:flex">
            <IconButton
              onClick={scrollToContact}
              label="Contact Us"
              icon={Phone}
            />
          </div>
          <div className="block lg:hidden z-50">
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
            >
              {menuOpen ? (
                <X strokeWidth={2.5} className="text-white" />
              ) : (
                <Menu strokeWidth={2.5} className="text-black" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {menuOpen && (
        <div className="fixed w-screen z-40 bg-black/70  backdrop-blur-md h-screen lg:hidden">
          <Container className="space-y-6 animate-slideUp z-40 mt-28">
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `text-lg font-medium block w-fit transition ${isActive ? "text-(--primary-green)" : "text-white"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}

              <li className="w-fit">
                <p
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className="text-lg font-medium mb-2 text-white flex items-center gap-4"
                >
                  Services
                  <ChevronDown
                    className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : "rotate-0"
                      }`}
                  />
                </p>
                <div
                  className={`overflow-hidden transition-all duration-300 pl-4 ${servicesOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                  {servicesItems?.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `block py-1 transition  ${isActive ? "text-(--primary-green)" : "text-white"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
              </li>
            </ul>
            <IconButton
              onClick={() => {
                closeMenu();
                scrollToContact();
              }}
              label="Contact Us"
              icon={Phone}
            />
          </Container>
        </div>
      )}
    </>
  );
};

export default Header;
