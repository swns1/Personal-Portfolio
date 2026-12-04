import { Palette } from "@/components/interactive/palette";
import Link from "next/link";
import { Menu } from "lucide-react";
import { navigation, profile } from "@/content/profile";
import { Settings } from "@/components/preferences/settings";
import { Disclosure } from "@/components/ui/disclosure";

function Navigation({ label }: { label: string }) {
  return <nav aria-label={label}>{navigation.map(item =>
    <a key={item.href} href={item.href}>{item.label}</a>
  )}</nav>;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="wordmark" href="/"><span className="initials" aria-hidden>sw/s</span>{profile.shortName}</Link>
        <div className="desktop-nav"><Navigation label="Primary" /></div>
        <div className="tools">
          <Palette /><Settings />
          <Disclosure className="mobile-nav" label="Navigation menu" icon={<Menu size={22} aria-hidden />}>
            <Navigation label="Mobile navigation" />
          </Disclosure>
        </div>
      </div>
    </header>
  );
}
