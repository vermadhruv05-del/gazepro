export interface NavItem {
  label: string;
  path: string;
}

export interface ServiceItem {
  name: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
];

export const SERVICES: ServiceItem[] = [
  { name: "Influencer Marketing 360", path: "/services/imc" },
  { name: "Gaze Pro Talent", path: "/services/tm" },
  { name: "Brand content & IP Production", path: "/services/bcm" },
];
