import { SitePage } from "@/components/layout/site-page";
import { Spotlight } from "@/components/motion/spotlight";

/** Public site (homepage and marketing pages): light by default, dark on demand (doc 11). */
export default function MarketingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SitePage>
      {children}
      <Spotlight />
    </SitePage>
  );
}
