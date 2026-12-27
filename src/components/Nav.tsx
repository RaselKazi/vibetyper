import type { MouseEvent, Ref } from "react";
import type { SectionName } from "../lib/ui";
import { Button } from "./Button";
import styles from "./Nav.module.css";

type Props = { ref?: Ref<HTMLElement>; active: SectionName | null; onGo: (name: SectionName) => void };
const links: { label: string; name: SectionName }[] = [
  { label: "Overview", name: "overview" }, { label: "The vibe row", name: "vibe-row" },
  { label: "Inside", name: "inside" }, { label: "Specs", name: "specs" },
];
export function Nav({ ref, active, onGo }: Props) {
  const go = (event: MouseEvent<HTMLAnchorElement>, name: SectionName) => { event.preventDefault(); onGo(name); };
  return <nav ref={ref} className={styles.nav}>
    <a className={styles.logo} href="#overview" onClick={(e) => go(e, "overview")}><span>vibe</span>typer</a>
    <div className={styles.links}>{links.map((link) => <a key={link.name} href={`#${link.name}`} aria-current={active === link.name ? "true" : undefined} className={active === link.name ? styles.active : ""} onClick={(e) => go(e, link.name)}>{link.label}</a>)}</div>
    <Button small>Pre-order</Button>
  </nav>;
}
