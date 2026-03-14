import Container from "@/components/container";
import Typography from "@/components/shared/typography";

const TERMS_DATA = {
  title: "Terms & Conditions",
  lastUpdated: "22-01-2026",
  intro:
    "By accessing or using the Gaze Pro website and services, you agree to the following Terms & Conditions.",
  sections: [
    {
      title: "1. About Gaze Pro",
      points: [
        "Gaze Pro is an influencer marketing, creator management, and brand content production company that connects brands with creators for digital campaigns.",
      ],
    },
    {
      title: "2. Use of Website",
      points: [
        "You agree to:",
        "Use this website only for lawful purposes",
        "Provide accurate and truthful information",
        "Not misuse, copy, or exploit any content without permission",
        "Gaze Pro reserves the right to restrict access if misuse is detected.",
      ],
    },
    {
      title: "3. Creator Engagements",
      points: [
        "Creator onboarding does not guarantee campaigns or income",
        "Campaign selection depends on brand requirements",
        "Creators must follow brand guidelines and timelines once confirmed",
        "Payments are processed as per agreed campaign terms",
        "Failure to deliver content or meet commitments may result in non-payment or removal from future campaigns.",
      ],
    },
    {
      title: "4. Brand Campaigns",
      points: [
        "Campaign timelines, deliverables, and pricing are mutually agreed",
        "Gaze Pro is not responsible for performance results beyond agreed scope",
        "Brands must provide clear briefs and timely approvals",
      ],
    },
    {
      title: "5. Payments & Fees",
      points: [
        "Payment terms are defined per campaign or agreement",
        "Delays due to incomplete deliverables or approvals are not Gaze Pro’s responsibility",
        "Any applicable taxes are the responsibility of the creator or brand",
      ],
    },
    {
      title: "6. Intellectual Property",
      points: [
        "All content created under campaigns may be used as per agreed usage rights",
        "Unauthorized use, resale, or distribution of content is prohibited",
        "Website content, branding, and assets belong to Gaze Pro",
      ],
    },
    {
      title: "7. Limitation of Liability",
      points: [
        "Gaze Pro is not liable for:",
        "Losses arising from campaign performance",
        "Disputes between brands and creators beyond agreed contracts",
        "Technical issues beyond reasonable control",
      ],
    },
    {
      title: "8. Termination",
      points: [
        "Gaze Pro reserves the right to suspend or terminate access to services without prior notice if terms are violated.",
      ],
    },
    {
      title: "9. Governing Law",
      points: ["These Terms & Conditions are governed by the laws of India."],
    },
    {
      title: "10. Contact Information",
      points: ["For questions regarding these Terms: collabs@gazepro.in"],
    },
  ],
};

const TermsCondition = () => {
  return (
    <Container className="space-y-3">

      <div className="h-28"/>
      <Typography as="h3" className="uppercase">
        {TERMS_DATA?.title}
      </Typography>
      <Typography as="p-b">
        Last updated:{" "}
        <span className="text-(--primary-green)">
          {TERMS_DATA?.lastUpdated}
        </span>
      </Typography>
      <Typography className="text-(--primary-mute) mt-2">
        {TERMS_DATA?.intro}
      </Typography>
      <div className="mt-10 space-y-6">
        {TERMS_DATA?.sections?.map((section, index) => (
          <div key={index}>
            <Typography as="p-b">{section?.title}</Typography>

            {section?.points?.map((point, idx) => {
              const isEmail = point.includes("@");

              return (
                <Typography
                  key={idx}
                  as="p14"
                  className="text-(--primary-mute) mt-1 block"
                >
                  {isEmail ? (
                    <>
                      For questions regarding these Terms:{" "}
                      <a
                        href={`#`}
                        target="_blank"
                        className="text-(--primary-green) underline"
                      >
                        {point.split(": ").pop()}
                      </a>
                    </>
                  ) : (
                    point
                  )}
                </Typography>
              );
            })}
          </div>
        ))}
      </div>
    </Container>
  );
};

export default TermsCondition;
