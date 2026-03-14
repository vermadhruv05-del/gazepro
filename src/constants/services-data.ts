import ServiceImage1 from "@/assets/section-image/service-card-1.png";
import ServiceImage2 from "@/assets/section-image/service-card-2.png";
import ServiceImage3 from "@/assets/section-image/service-card-3.png";

export const servicesData = [
  {
    id: 1,
    title: "Influencer Marketing 360°",
    description: [
      "We plan and execute influencer marketing campaigns from start to scale covering creator discovery, campaign strategy, execution, and performance tracking.",
      "Built to drive awareness, trust, and measurable growth — not just reach.",
    ],
    image: ServiceImage1,
    bgColor: "bg-(--bg-pink-soft)",
    slug: "/services/imc",
  },
  {
    id: 2,
    title: "Gaze Pro Talents",
    description: [
      "Gaze Pro Talents is our curated creator management vertical focused on long-term growth.",
      "We manage brand collaborations, pricing, & opportunities while providing creators with structured guidance, monthly profile reviews, & growth resources to help them build sustainable careers.",
    ],
    image: ServiceImage2,
    bgColor: "bg-(--bg-cream-soft)",
    slug: "/services/tm",
  },
  {
    id: 3,
    title: "Brand Content & IP Production",
    description: [
      "We produce strategy-led brand content from scripting and casting to production and editing.",
      "All content is built for multi-platform performance, with full IP and usage rights shared with brands to scale across organic and paid channels.",
    ],
    image: ServiceImage3,
    bgColor: "bg-(--bg-blue-soft)",
    slug: "/services/bcm",
  },
];
