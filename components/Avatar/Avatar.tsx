import Image from "next/image";
import styles from "./Avatar.module.css";

type AvatarProps = {
  src?: string;
  alt?: string;
  mode?: "card" | "image";
  title?: string;
  subtitle?: string;
  popoverPosition?: "top" | "bottom" | "bottom-end" | "left" | "right";
};

export default function Avatar({
  src,
  alt = "User avatar",
  mode = "image",
  title,
  subtitle,
  popoverPosition = "bottom",
}: AvatarProps) {
  const image = (
    <Image
      className={styles.image}
      src={src || "/user.svg"}
      alt={alt}
      width={32}
      height={32}
    />
  );

  const card = (
    <div className={styles.card}>
      {image}
      <div className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subtitle}>{subtitle}</span>
      </div>
    </div>
  );

  if (mode === "image") {
    return (
      <button
        type="button"
        className={`${styles.popoverWrapper} ${styles[`popover${popoverPosition}`]}`}
        aria-label={title ? `${title} profile` : alt}
      >
        {image}
        <div className={styles.popover}>{card}</div>
      </button>
    );
  }

  return card;
}
