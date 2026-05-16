'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Particles from '@/components/Particles';
import styles from './letter.module.css';

const LETTER = `April 26th, a day I will never forget. That day I met a beautiful girl, a young lady who pulled a thousand smiles out of me, a woman who showed me that there are still incredible people in this world worth knowing. A princess with the prettiest feelings, and even when she tries to hide them, you can see it in her eyes and in the way she writes. You have so much to say, and I have so much to listen to. A beautiful gift from life that I never expected.

Talking to you makes me happy. I want to surprise you. I do not want to be like the rest. Tell me your dreams, tell me your fantasies, tell me your sorrows, tell me your joys. I will be here, paying attention. People connect all of a sudden and find in someone everything they were always looking for.

How many hours have we been talking? How many hours listening? Wondering inside if this is real or if I am dreaming. I think about the thousand ways we could get lost, but in another world I know I am with you, and if I come looking for you again and everything goes wrong, let us change universes.

And if you were only the size of all my thoughts, you would not fit in the world, because of how many times a day I think of you. I would love to hold you so tight we run out of air, wanting to escape from you and stay with you at the same time.

I, who never believed in anyone, and without knowing it, you arrived. You did not share your life with anyone, but you gave a piece of it to me. You made me get used to my life feeling unreal.

And just in case, for some reason, you have not understood it yet, you are the best thing I have ever known.`;

export default function LetterPage() {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const startDelay = setTimeout(() => {
      function tick() {
        const i = indexRef.current;
        if (i >= LETTER.length) {
          setDone(true);
          return;
        }
        const ch = LETTER[i];
        setTyped(LETTER.slice(0, i + 1));
        indexRef.current = i + 1;

        let delay = 22;
        if (ch === ' ') delay = 12;
        else if (ch === ',') delay = 140;
        else if (ch === '.') delay = 260;
        else if (ch === '?') delay = 260;
        else if (ch === '\n') delay = 320;
        else delay = 18 + Math.random() * 30;

        timerRef.current = setTimeout(tick, delay);
      }
      tick();
    }, 900);

    return () => {
      clearTimeout(startDelay);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function skip() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setTyped(LETTER);
    setDone(true);
  }

  const paragraphs = typed.split('\n').filter(Boolean);

  return (
    <main className={styles.main}>
      <Particles density={1.3} />

      <article className={styles.letter}>
        <header className={styles.header}>
          <p className={styles.forYou}>For</p>
          <h1 className={styles.name}>Rory</h1>
          <div className={styles.divider}>
            <span className={styles.heart}>♥</span>
          </div>
        </header>

        <div className={styles.body}>
          {paragraphs.map((p, i) => {
            const isLast = i === paragraphs.length - 1;
            return (
              <p key={i} className={styles.paragraph}>
                {p}
                {isLast && !done && <span className={styles.caret} aria-hidden>|</span>}
              </p>
            );
          })}
          {paragraphs.length === 0 && (
            <p className={styles.paragraph}>
              <span className={styles.caret} aria-hidden>|</span>
            </p>
          )}
        </div>

        <footer className={styles.footer}>
          <div className={`${styles.signature} ${done ? styles.signatureShow : ''}`}>
            <span className={styles.sigDash}>—</span>
            <span className={styles.sigText}>yours</span>
          </div>

          <div className={styles.actions}>
            {!done && (
              <button onClick={skip} className={styles.skip}>
                skip animation
              </button>
            )}
            <Link href="/" className={styles.back}>
              ← back
            </Link>
          </div>
        </footer>
      </article>
    </main>
  );
}
