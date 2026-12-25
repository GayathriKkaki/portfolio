import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.scss";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  download?: boolean;
};

export default function Button({ href, children, variant = "primary", external, download }: Props) {
  const className = `${styles.button} ${styles[variant]}`;
  if (external || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={className}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
