import Link from "next/link";
import { profile } from "@/data/profile";
import { aiEnabled } from "@/lib/assistant";
import ThemePicker from "../ThemePicker/ThemePicker";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import styles from "./Header.module.scss";

const nav = [
  { label: "About", href: "/#about" },
  { label: aiEnabled ? "Ask AI" : "Q&A", href: "/#ask" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          {profile.name}
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.controls}>
          <ThemePicker />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
