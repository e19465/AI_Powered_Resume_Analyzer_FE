"use client";

import NextLink from "next/link";
import { forwardRef, Ref } from "react";
import NProgress from "nprogress";
import { shouldTriggerStartEvent } from "./shouldTriggerStartEvent";
///////////////////////////////////////////////////////////////

interface ProgressLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export const ProgressLink = forwardRef(
  (
    { href, onClick, ...rest }: ProgressLinkProps,
    ref: Ref<HTMLAnchorElement>
  ) => {
    const useLink = href && href.startsWith("/");

    if (!useLink) return <a href={href} onClick={onClick} {...rest} />;

    return (
      <NextLink
        href={href}
        onClick={(event) => {
          if (shouldTriggerStartEvent(href, event)) NProgress.start();
          if (onClick) onClick(event);
        }}
        {...rest}
        ref={ref}
      />
    );
  }
);

ProgressLink.displayName = "ProgressLink";
