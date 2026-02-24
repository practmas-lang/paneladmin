import { FaDollarSign } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdOutlineMessage } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";

import styles from "./stateCard.module.css";
function StateCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardItem}>
        <div>
          <FaDollarSign size={30} color="#3DA9FC" />
        </div>
        <div>
          <p className={styles.parag}>Monthly Revenue</p>
          <p className={styles.num}> $3,806</p>
        </div>
      </div>
      <div className={styles.cardItem}>
        <div>
          <FaCartShopping size={30} color="#3DA9FC" />
        </div>
        <div>
          <p className={styles.parag}>New Orders</p>
          <p className={styles.num}> 32</p>
        </div>
      </div>
      <div className={styles.cardItem}>
        <div>
          <MdOutlineMessage size={30} color="#3DA9FC" />
        </div>
        <div>
          <p className={styles.parag}> Pending Reviews</p>
          <p className={styles.num}> 58</p>
        </div>
      </div>
      <div className={styles.cardItem}>
        <div>
          <FaUserPlus size={30} color="#3DA9FC" />
        </div>
        <div>
          <p className={styles.parag}> New Customers</p>
          <p className={styles.num}> 9</p>
        </div>
      </div>
    </div>
  );
}

export default StateCard;
