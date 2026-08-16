import Link from "next/link";

export function Breadcrumbs({ current }: { current: string }) {
  return <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span>→</span><span aria-current="page">{current}</span></nav>;
}
