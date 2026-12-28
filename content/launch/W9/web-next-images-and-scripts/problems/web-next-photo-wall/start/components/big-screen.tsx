import styles from "./big-screen.module.css";

/** The same words as on the big screen in the reading room, where thin letters cannot be read from far away. */
export function BigScreen() {
  return (
    <section className={styles.screen} aria-label="Big screen">
      <h2>Now on the big screen</h2>
      <h3>Reading room, Old Bazaar</h3>
      <blockquote>The mela runs until Sunday. The last bus waits for you.</blockquote>
    </section>
  );
}
