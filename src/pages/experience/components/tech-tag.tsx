import styles from "./Timeline.module.css";

export function TechTag({ imgTech }: { imgTech: string }) {
  return (
    <div className={styles.tag}>
      <img src={imgTech} />
    </div>
  );
}
