import {
  useDeleteOrderMutation,
  useGetOrdersQuery
} from "../../redux/ordersApi";
import styles from "./orderTable.module.css";
import ShowOrderTable from "./ShowOrderTable";

function OrderTable() {
  const { data: orders, isLoading, error } = useGetOrdersQuery();
  const [deleteOrder] = useDeleteOrderMutation();
  if (isLoading) return <p>Loading....</p>;
  if (error) return <p>No orders found</p>;
  return (
    <div className={styles.main}>
      <ShowOrderTable orders={orders} deleteOrder={deleteOrder} />
    </div>
  );
}

export default OrderTable;
