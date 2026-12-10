"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToId } from "@/components/layout/SmoothScroll";

type Props = ComponentProps<typeof Link> & { href: string };

/** Link that smooth-scrolls when targeting a section on the current page. */
export function AnchorLink({ href, onClick, ...rest }: Props) {
  const pathname = usePathname();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const [path, hash] = href.split("#");
    if (!hash || (path && path !== pathname)) return;
    if (scrollToId(hash)) {
      e.preventDefault();
      history.replaceState(null, "", `#${hash}`);
    }
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
