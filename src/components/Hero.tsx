import type { Ref } from "react";
import { Button } from "./Button";
import styles from "./Hero.module.css";

type Props = { ref?: Ref<HTMLElement>; cueRef?: Ref<HTMLSpanElement> };
export function Hero({ ref, cueRef }: Props) {
  return (
    <header ref={ref} id="overview" className={styles.hero}>
      <h1>
        The keyboard for
        <br />
        <em>vibecoders.</em>
      </h1>
      <p className={styles.lede}>
        A low-profile mechanical keyboard for Mac, with a vibe row: four keys to
        prompt, talk, reject and accept, right where your thumbs already are.
      </p>
      <div className={styles.cta}>
        <Button>Pre-order · $149</Button>
        <span ref={cueRef} className={styles.cue}>
          Scroll to look inside <span className={styles.arrow}>↓</span>
        </span>
      </div>
    </header>
  );
}
