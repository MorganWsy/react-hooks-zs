import styles from "./index.module.css";
export default function Button() {
  return (
    <div className={styles.container}>
      <button className={styles.btn}>按钮1</button>
      <button className={styles["btn-warning"]}>按钮2</button>
      <button className={styles["btnError"]}>按钮3</button>
      <button className={styles["btn-primary"]}>按钮4</button>
    </div>
  );
}


