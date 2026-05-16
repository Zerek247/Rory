'use client';

import Link from 'next/link';
import Particles from '@/components/Particles';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <main className={styles.main}>
      <Particles density={1} />

      <div className={styles.frame}>
        <p className={styles.kicker}>Specially programmed for</p>
        <h1 className={styles.name}>Rory</h1>

        <div className={styles.divider}>
          <span className={styles.heart}>♥</span>
        </div>

        <p className={styles.subtitle}>
          A letter waits for you, written between heartbeats.
        </p>

        <Link href="/letter" className={styles.button}>
          <span className={styles.buttonInner}>Click here, pretty Rory</span>
          <span className={styles.buttonGlow} aria-hidden />
        </Link>

        <p className={styles.footnote}>made with love · only for you</p>
      </div>
    </main>
  );
}
