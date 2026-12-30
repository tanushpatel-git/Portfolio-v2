import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { Link as RouterLink } from "react-router-dom";

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  replace?: boolean;
  scroll?: boolean;
  prefetch?: boolean | null;
}

function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:|ftp:|sms:)/i.test(href) || href.startsWith("//");
}

/**
 * Drop-in replacement for `next/link` backed by React Router.
 * External URLs, mailto/tel links, and in-page `#hash` links use normal anchors;
 * internal paths navigate client-side without a full page reload.
 */
const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, replace, scroll, prefetch: _prefetch, onClick, target, rel, children, ...rest },
  ref,
) {
  if (isExternalHref(href) || href.startsWith("#") || target === "_blank") {
    return (
      <a {...rest} ref={ref} href={href} target={target} rel={rel} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <RouterLink
      {...rest}
      ref={ref}
      to={href}
      replace={replace}
      preventScrollReset={scroll === false}
      target={target}
      rel={rel}
      onClick={onClick as ((event: MouseEvent<HTMLAnchorElement>) => void) | undefined}
    >
      {children}
    </RouterLink>
  );
});

export default Link;
