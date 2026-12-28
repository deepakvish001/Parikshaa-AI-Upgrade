import Image from "next/image";
import { pictures } from "@/lib/pictures";
import styles from "./photo-wall.module.css";

export function PhotoWall() {
  return (
    <ul className={styles.wall}>
      {pictures.map((picture) => (
        <li key={picture.src} className={styles.tile}>
          <div className={styles.box}>
            <Image src={picture.src} alt={picture.alt} fill className={styles[picture.kind]} />
          </div>
          <h3>{picture.title}</h3>
        </li>
      ))}
    </ul>
  );
}
