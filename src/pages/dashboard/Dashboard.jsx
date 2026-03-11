import SectionTitle from "../../components/SectionTitle/SectionTitle";
import StateCard from "../../components/StateCard/StateCard";
import { FaDollarSign } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdOutlineMessage } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";
import styles from "./dashboard.module.css";
import DashboardChart from "../../components/Chart/DashboardChart";

const stats = [
  { id: 1, icon: FaDollarSign, title: "Monthly Revenue", number: "$3,806" },
  { id: 2, icon: FaCartShopping, title: "New Orders", number: "32" },
  { id: 3, icon: MdOutlineMessage, title: "Pending Reviews", number: "58" },
  { id: 4, icon: FaUserPlus, title: "New Customers", number: "9" }
];
function Dashboard() {
  return (
    <div>
      <SectionTitle />

      <div className={styles.statsGrid}>
        {stats.map(stat =>
          <StateCard
            key={stat.id}
            icon={stat.icon}
            title={stat.title}
            number={stat.number}
          />
        )}
      </div>
      <div className={styles.chart}>
        <h3>30 Day Revenue History</h3>
        <DashboardChart />
      </div>
    </div>
  );
}

export default Dashboard;
