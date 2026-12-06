import Link from "next/link";
import { site } from "@/lib/content";

export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={(size * 704) / 252}
      height={size}
      viewBox="0 0 704 252"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(13 -155)">
        <path d="M-13 402 66 159H175L254 402H185L120 201 57 402Z" />
        <path
          d="M473 225H403
             C399 209 386 201 365 201
             C342 201 329 211 329 226
             C329 242 343 247 373 255L404 263
             C450 275 471 295 471 326
             C471 380 432 406 365 406
             C300 406 258 385 249 332H319
             C324 352 339 361 361 361
             C384 361 396 352 396 336
             C396 321 384 315 360 309L328 301
             C281 291 253 271 253 230
             C253 184 292 156 361 156
             C422 156 465 177 473 225Z"
        />
        <path d="M612 159H690L608 263 691 402H618L565 316 531 359 479 326Z" />
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="#top"
      className={`flex items-center text-ink ${className}`}
      aria-label={`${site.name} — back to top`}
    >
      <LogoMark />
    </Link>
  );
}
