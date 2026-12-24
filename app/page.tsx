import { HomeLanding } from "@/components/HomeLanding";
import { JsonLd } from "@/components/JsonLd";
import { HOME_PAGE_FAQS } from "@/lib/home-faq";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageCanonical } from "@/lib/site";
import { webApplicationSchema, webPageAndFaqSchema } from "@/lib/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  ...pageCanonical("/"),
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: "meinumzugsrechner.de",
    images: [{ url: "/og-image.png", width: 1199, height: 627, alt: "meinumzugsrechner.de: Umzugskosten berechnen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  const pageSchema = webPageAndFaqSchema({
    path: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    faqs: HOME_PAGE_FAQS,
  });

  return (
    <>
      <JsonLd id="ld-home-webpage-faq" data={pageSchema} />
      <JsonLd id="ld-home-app" data={webApplicationSchema()} />
      <HomeLanding />
    </>
  );
}

