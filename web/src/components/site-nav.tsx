"use client";

import { useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { stegaClean } from "next-sanity";

import type { LANDING_PAGE_QUERY_RESULT } from "../../sanity.types";

type Navigation = NonNullable<NonNullable<LANDING_PAGE_QUERY_RESULT>["navigation"]>;

function anchorHref(slug: string | null) {
  const id = stegaClean(slug ?? "");
  return id ? `#${id}` : undefined;
}

function linkLabel(item: { title: string | null; name: string | null }) {
  return item.title?.trim() || item.name?.trim() || "";
}

let cancelAnchorScroll: (() => void) | undefined;

function scrollToAnchor(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;

  cancelAnchorScroll?.();

  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY);
  const start = window.scrollY;
  const change = top - start;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || Math.abs(change) < 2) {
    window.scrollTo(0, top);
    return true;
  }

  const duration = Math.min(640, Math.max(320, Math.abs(change) * 0.18));
  const startTime = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
    if (cancelAnchorScroll === stop) cancelAnchorScroll = undefined;
  };

  cancelAnchorScroll = stop;
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchmove", stop, { passive: true });

  const tick = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - (1 - progress) ** 3;
    window.scrollTo(0, start + change * eased);
    if (progress < 1) frame = requestAnimationFrame(tick);
    else stop();
  };

  frame = requestAnimationFrame(tick);
  return true;
}

function MenuIcon() {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 50 50"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M8 13H48" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M14.6671 25H48.0004" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M8 37H48" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteNav({
  title,
  items,
  className,
}: {
  title: string | null;
  items: Navigation["items"];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const links = (items ?? []).flatMap((item) => {
    const label = linkLabel(item);
    return label ? [{ ...item, label }] : [];
  });

  if (!title && links.length === 0) return null;

  return (
    <header className={className}>
      <div className="px-x py-section">
        <div className="mx-auto flex w-full max-w-content items-center justify-between desktop:items-end">
          {title ? <p className="font-sans text-heading font-normal">{title}</p> : <span />}
          {links.length > 0 ? (
            <nav aria-label="Primary" className="hidden desktop:block">
              <ul className="flex items-center gap-[30px]">
                {links.map((item) => (
                  <li key={item._key}>
                    <NavLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          {links.length > 0 ? (
            <button
              type="button"
              className="desktop:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <MenuIcon />
            </button>
          ) : null}
        </div>
      </div>
      {open && links.length > 0 ? (
        <nav id="site-menu" aria-label="Primary" className="px-x pb-section desktop:hidden">
          <ul className="mx-auto flex w-full max-w-content flex-col gap-stack">
            {links.map((item) => (
              <li key={item._key}>
                <NavLink item={item} onNavigate={() => setOpen(false)} />
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function NavLink({
  item,
  onNavigate,
}: {
  item: { _key: string; label: string; slug: string | null };
  onNavigate?: () => void;
}) {
  const href = anchorHref(item.slug);
  const className =
    "hover:text-(--link-accent) hover:no-underline desktop:text-2xl desktop:leading-[1.05]";

  if (!href) return <span className={className}>{item.label}</span>;

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const id = href.slice(1);
    if (!document.getElementById(id)) return;

    event.preventDefault();
    if (onNavigate) flushSync(onNavigate);
    scrollToAnchor(id);
    if (window.location.hash !== href) history.pushState(null, "", href);
  }

  return (
    <a className={className} href={href} onClick={onClick}>
      {item.label}
    </a>
  );
}
