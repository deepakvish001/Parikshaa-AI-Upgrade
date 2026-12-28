import { pictures } from "@/lib/pictures";
import styles from "./photo-wall.module.css";

export function PhotoWall() {
  return (
    <ul className={styles.wall}>
      {pictures.map((picture) => (
        <li key={picture.src} className={styles.tile}>
          <div className={styles.box}>{/* The picture goes here. */}</div>
          <h3>{picture.title}</h3>
        </li>
      ))}
    </ul>
  );
}
