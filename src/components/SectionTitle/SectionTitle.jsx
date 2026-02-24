import styles from "./sectionTitle.module.css";
import imgheading from "../../assets/imagesHeading.png";
import { TbSourceCode } from "react-icons/tb";

function SectionTitle() {
  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3>Welcome to the react-admin e-commerce demo</h3>
        <div className={styles.btnSource}>
          <TbSourceCode size={25} color="#fff" />
          <button>Source for this demo </button>
        </div>
      </div>
      <img src={imgheading} />
    </div>
  );
}

export default SectionTitle;
