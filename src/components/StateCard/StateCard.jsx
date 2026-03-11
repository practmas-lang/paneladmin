import styles from "./stateCard.module.css";

function StateCard({ icon: Icon, title, number }) {
  return (
    <div className={styles.cardItem}>
      <div>
        <Icon size={28} color="#3DA9FC" />
      </div>
      <div>
        <p className={styles.parag}>
          {title}
        </p>
        <p className={styles.num}>
          {number}
        </p>
      </div>
    </div>
  );
}

export default StateCard;
