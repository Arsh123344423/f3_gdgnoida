import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.wrapper}>
        <div className={styles.glow} />
        <Link href="/play" className={styles.button}>
          Player Enter
          <span className={styles.arrow}>→</span>
        </Link>
      </div>
    </main>
  );
}