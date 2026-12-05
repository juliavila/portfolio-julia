import { CSSProperties } from 'react';
import styles from './styles.module.scss';

// how long each character takes to scroll by: bigger = slower.
// tying the duration to the text length keeps the speed constant for any text.
const SECONDS_PER_CHARACTER = 0.3;

function InfinityMarquee({ text }: { text: string }) {
  const style = {
    '--marquee-duration': `${text.length * SECONDS_PER_CHARACTER}s`
  } as CSSProperties;

  // two identical copies side by side: the track slides one copy's width (-50%)
  // and restarts, so the loop is seamless and the text starts on the left
  return <div className={styles.marquee} style={style}>
    <div className={styles.track}>
      <span className={styles.item}>{text}</span>
      <span className={styles.item} aria-hidden="true">{text}</span>
    </div>
  </div>
}

export default InfinityMarquee;
