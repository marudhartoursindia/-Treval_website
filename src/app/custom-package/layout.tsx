import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom India Tour Package Planner",
  description:
    "Design your bespoke custom tour itinerary across Rajasthan, Jaipur, Jodhpur, Udaipur, Jaisalmer, Agra, and Varanasi with Marudhar Tours India.",
  alternates: {
    canonical: "/custom-package",
  },
  openGraph: {
    title: "Custom India Tour Package Planner | Marudhar Tours India",
    description:
      "Build your personalized luxury Rajasthan & India trip with private chauffeurs, heritage hotels, and local native guides.",
    url: "/custom-package",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom India Tour Package Planner | Marudhar Tours India",
    description:
      "Build your personalized luxury Rajasthan & India trip with private chauffeurs, heritage hotels, and local native guides.",
  },
};

export default function CustomPackageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
