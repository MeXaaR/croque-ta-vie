import type { ReactNode } from "react";
import Link from "next/link";
import { parentSection } from "../_data/site";

export function Breadcrumbs({ current, path }: { current: ReactNode; path?: string }) {
  const parent = path && parentSection(path);
  return (
    <nav className="breadcrumbs" aria-label="Fil d’Ariane">
      <Link href="/">Accueil</Link><span aria-hidden="true">→</span>
      {parent && <><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">→</span></>}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
