import type { Ref } from "react";
import { Button } from "./Button";
import styles from "./Final.module.css";
export function Final({ ref }: { ref?: Ref<HTMLElement> }) {
  return <section ref={ref} id="specs" className={styles.final}>
    <h2>Type, only when<br />it matters.</h2>
    <p>Vibetyper for Mac. In Silver and Signal Blue.</p>
    <div className={styles.actions}><Button>Pre-order · $149</Button><Button ghost>Compare models</Button></div>
    <small>© 2026 Vibetyper</small>
  </section>;
}
