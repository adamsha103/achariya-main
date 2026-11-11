"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

// A Link that loads its page in the background only when the visitor hovers or
// focuses it (or touches it on a phone). Used for the menu and footer, which
// hold dozens of links: prefetching them all would download every page on load.
export default function HoverLink({ onMouseEnter, onFocus, onTouchStart, ...props }: ComponentProps<typeof Link>) {
  const [active, setActive] = useState(false);
  return (
    <Link
      {...props}
      prefetch={active ? null : false}
      onMouseEnter={(e) => { setActive(true); onMouseEnter?.(e); }}
      onFocus={(e) => { setActive(true); onFocus?.(e); }}
      onTouchStart={(e) => { setActive(true); onTouchStart?.(e); }}
    />
  );
}
