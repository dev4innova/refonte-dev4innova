import { NightPage } from "@/components/layout/night-page";

/** Public site (homepage and marketing pages): the dark "night studio" scope (doc 10). */
export default function MarketingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <NightPage>{children}</NightPage>;
}
