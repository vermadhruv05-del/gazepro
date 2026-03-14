import Container from "../container";
import logo from "@/assets/footer-logo.svg";
import LocationPin from "@/assets/map-pin.svg";
import Call from "@/assets/call.svg";
import Mail from "@/assets/mail.svg";
// import Facebook from "@/assets/facebook.svg";
// import Twitter from "@/assets/twiter.svg";
import Instagram from "@/assets/instagram.svg";
import Linkdin from "@/assets/linkdin.svg";
import Typography from "./typography";
import footerDote from "@/assets/footer-dote.svg";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { NAV_ITEMS, SERVICES } from "@/constants/navigation";
import { useState } from "react";

interface FooterLinkProps {
  to: string;
  label: string;
  external?: boolean;
  active?: boolean;
}

const FooterLink: React.FC<FooterLinkProps> = ({
  to,
  label,
  external,
  active,
}) => (
  <li className="flex items-center gap-1.5 lg:gap-3">
    <img src={footerDote} alt="" />

    {external ? (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={`transition ${
          active
            ? "text-(--primary-green)"
            : "text-(--primary-gray) hover:text-white"
        }`}
      >
        <Typography>{label}</Typography>
      </a>
    ) : (
      <NavLink
        to={to}
        className={({ isActive }) =>
          `transition ${
            isActive
              ? "text-(--primary-green)"
              : "text-(--primary-gray) hover:text-white"
          }`
        }
      >
        <Typography>{label}</Typography>
      </NavLink>
    )}
  </li>
);

interface SocialIconProps {
  to: string;
  icon: string;
  alt: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ to, icon, alt }) => (
  <Link
    to={to}
    target="_blank"
    className="inline-flex rounded-full transition-all duration-300 ease-out hover:scale-110 hover:shadow-[0_0_20px_var(--primary-green)]"
  >
    <img src={icon} alt={alt} className="w-9 h-9" />
  </Link>
);

interface FooterContactItemProps {
  icon: string;
  text: string;
}

const FooterContactItem: React.FC<FooterContactItemProps> = ({
  icon,
  text,
}) => (
  <li className="flex gap-2.5">
    <img src={icon} alt="" />
    <Typography className="text-(--primary-gray)">{text}</Typography>
  </li>
);

const Footer = () => {
  const navigate = useNavigate();
  const [serviceOpen, setServiceOpen] = useState(false);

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
    <footer className="bg-(--primary-black) rounded-t-4xl pt-15 ">
      <Container>
        <div className="pb-8.25 flex flex-col lg:flex-row">
          <div className="max-w-full lg:max-w-80 xl:max-w-111 2xl:xl:max-w-2/5 min-[1728px]:max-w-1/2 pb-6.5 lg:pr-16 xl:pr-23.25">
            <figure
              className="max-w-111 aspect-444/61 cursor-pointer"
              onClick={() => {
                navigate("/");
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              <img
                src={logo}
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </figure>

            <Typography className="text-(--primary-gray) mt-6.5">
              Gaze Pro is a creator-led influencer marketing and brand content
              production company. We help brands scale through high-performing
              creators, UGC at volume, and performance-driven campaigns across
              digital platforms.
            </Typography>
          </div>
          <div className="flex-1 flex flex-col sm:flex-row gap-6.5 pt-6.5 lg:pt-0 justify-between lg:pl-16 xl:pl-10 2xl:pl-29.75 border-t lg:border-t-0 lg:border-l border-(--primary-gray)">
            <div className="min-w-fit">
              <Typography as="h6" className="text-white mb-4">
                Useful Links
              </Typography>

              <ul className="space-y-4">
                {NAV_ITEMS.map((item) => (
                  <FooterLink
                    key={item.path}
                    to={item.path}
                    label={item.label}
                  />
                ))}

                <li className="relative group">
                  <div
                    className="flex items-center gap-1.5 lg:gap-3 cursor-pointer"
                    onClick={() => setServiceOpen(!serviceOpen)}
                  >
                    <img src={footerDote} alt="" />
                    <Typography className="text-(--primary-gray) group-hover:text-white">
                      Services
                    </Typography>
                  </div>

                  <ul
                    className={`absolute left-6 top-full mt-2 w-60 bg-white overflow-hidden rounded-xl shadow-lg transition-all duration-200 ${
                      serviceOpen
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                    }`}
                  >
                    {SERVICES.map((service) => (
                      <li key={service.path}>
                        <NavLink
                          to={service.path}
                          onClick={() => setServiceOpen(false)}
                          className={({ isActive }) =>
                            `block px-4 py-2 text-sm transition ${
                              isActive
                                ? "bg-black text-white"
                                : "text-black hover:bg-black/10"
                            }`
                          }
                        >
                          {service.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>

                <div
                  className="flex items-center gap-1.5 lg:gap-3 cursor-pointer"
                  onClick={scrollToContact}
                >
                  <img src={footerDote} alt="" />
                  <Typography className="text-(--primary-gray) group-hover:text-white">
                    Contact Us
                  </Typography>
                </div>
              </ul>
            </div>
            <div>
              <Typography as="h6" className="text-white mb-4">
                Contact Us
              </Typography>
              <ul className="space-y-4 max-w-88">
                <FooterContactItem
                  icon={LocationPin}
                  text="HubHive 11, 262, 1st Floor, ITDC, Westend Marg, Saket, New Delhi 110030"
                />
                <FooterContactItem icon={Call} text="+91 8802021802" />
                <FooterContactItem icon={Mail} text="collabs@gazepro.in" />
              </ul>
            </div>
          </div>
        </div>
        <div className="py-6 md:py-8.25 border-t border-(--primary-gray) flex flex-wrap gap-6 items-center justify-between">
          <Typography className="text-(--primary-gray) text-center xl:text-left flex flex-wrap gap-1">
            © 2026 Gaze Pro. All Rights Reserved{" "}
          </Typography>
          <div className="grid grid-cols-2 gap-5 xl:gap-7.5">
            {/* <SocialIcon
              to="https://www.facebook.com/"
              icon={Facebook}
              alt="Facebook"
            />
            <SocialIcon to="https://x.com/" icon={Twitter} alt="Twitter" /> */}
            <SocialIcon
              to="https://www.instagram.com/gazepro.in/"
              icon={Instagram}
              alt="Instagram"
            />
            <SocialIcon
              to="https://www.linkedin.com/company/111524365/admin/dashboard/"
              icon={Linkdin}
              alt="LinkedIn"
            />
          </div>
          <div className="flex items-center gap-4 xl:gap-6">
            <FooterLink to="/terms-condition" label="Terms & Condition" />
            <FooterLink to="/privacy-policy" label="Privacy Policy" />
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
