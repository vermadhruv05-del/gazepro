import Container from "@/components/container";
import Typography from "@/components/shared/typography";

const PRIVACY_POLICY_DATA = {
  title: "Privacy Policy",
  lastUpdated: "22-01-2026",
  intro:
    "At Gaze Pro, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard data when you visit our website or work with us as a brand or creator.",
  sections: [
    {
      title: "1. Information We Collect",
      points: [
        "We may collect the following information when you interact with Gaze Pro:",
        "Personal details such as name, email address, phone number",
        "Brand or creator-related information shared through forms or communication",
        "Social media profile links (for creators)",
        "Campaign-related data shared by brands",
        "Website usage data (cookies, analytics, IP address)",
      ],
    },
    {
      title: "2. How We Use Your Information",
      points: [
        "Your information is used to:",
        "Connect brands with relevant creators",
        "Manage influencer marketing and UGC campaigns",
        "Communicate regarding collaborations, payments, or opportunities",
        "Improve our services and website experience",
        "Share updates, resources, or relevant opportunities (you can opt out anytime)",
      ],
    },
    {
      title: "3. Sharing of Information",
      points: [
        "We do not sell or rent your personal data.",
        "Information may be shared only:",
        "With brands or creators for campaign execution (with consent)",
        "With service partners strictly for operational purposes",
        "If required by law or legal authorities",
      ],
    },
    {
      title: "4. Data Security",
      points: [
        "We take reasonable technical and organizational measures to protect your information against unauthorized access, loss, or misuse.",
        "However, no online platform can guarantee 100% security.",
      ],
    },
    {
      title: "5. Cookies & Analytics",
      points: [
        "We may use cookies and third-party tools (such as analytics) to:",
        "Understand website traffic",
        "Improve performance and user experience",
        "You can disable cookies through your browser settings.",
      ],
    },
    {
      title: "6. Your Rights",
      points: [
        "You may:",
        "Request access to your data",
        "Ask for correction or deletion of your information",
        "Opt out of marketing communication at any time",
        "For requests, contact us at collabs@gazepro.in",
      ],
    },
    {
      title: "7. Changes to This Policy",
      points: [
        "Gaze Pro may update this Privacy Policy from time to time. Any changes will be posted on this page.",
      ],
    },
    {
      title: "8. Contact Us",
      points: [
        "If you have any questions about this Privacy Policy, reach out to us at: collabs@gazepro.in",
      ],
    },
  ],
};

const PrivacyPolicy = () => {
  return (
    <Container className=" space-y-3">
      <div className="h-28"/>
      <Typography as="h3" className="uppercase">
        {PRIVACY_POLICY_DATA?.title}
      </Typography>

      <Typography as="p-b">
        Last updated:{" "}
        <span className="text-(--primary-green)">
          {PRIVACY_POLICY_DATA?.lastUpdated}
        </span>
      </Typography>

      <Typography className="text-(--primary-mute) mt-2">
        {PRIVACY_POLICY_DATA?.intro}
      </Typography>

      <div className="mt-10 space-y-6">
        {PRIVACY_POLICY_DATA?.sections?.map((section, index) => (
          <div key={index}>
            <Typography as="p-b">{section.title}</Typography>
            {section?.points?.map((point, idx) => {
              const hasEmail = point.includes("@");

              return (
                <Typography
                  key={idx}
                  as="p14"
                  className="text-(--primary-mute) mt-1 block"
                >
                  {hasEmail ? (
                    <>
                      {point.split(":")[0]}:{" "}
                      <a
                        href={`#`}
                        target="_blank"
                        className="text-(--primary-green) underline"
                      >
                        collabs@gazepro.in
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

export default PrivacyPolicy;
