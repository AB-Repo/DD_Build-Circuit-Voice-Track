import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="TeachBack home">
      <svg viewBox="0 0 32 32" className="h-9 w-9" shapeRendering="crispEdges" aria-hidden>
        <path d="M3 3h11v3h4V3h11v23H18v3h-4v-3H3z" className="fill-primary" />
        <path d="M6 7h7v3h6V7h7v15h-7v3h-6v-3H6z" className="fill-card" />
        <path d="M9 11h3v3H9zm11 0h3v3h-3zM9 17h3v3H9zm11 0h3v3h-3z" className="fill-accent" />
        <path d="M15 10h2v13h-2z" className="fill-primary" />
      </svg>
      <span className="font-display text-sm">TeachBack</span>
    </Link>
  );
}
