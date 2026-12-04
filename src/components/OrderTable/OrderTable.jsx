import {
  useDeleteOrderMutation,
  useGetOrdersQuery
} from "../../redux/ordersApi";
import styles from "./orderTable.module.css";
import ShowOrderTable from "./ShowOrderTable";

function OrderTable({ searchTerm }) {
  const { data: orders = [], isLoading, error } = useGetOrdersQuery();
  const [deleteOrder] = useDeleteOrderMutation();
  if (isLoading) return <p>Loading....</p>;
  if (error) return <p>No orders found</p>;

  const filteredOrders = orders.filter(order => {
    const searchValue = searchTerm.trim().toLowerCase();
    return (
      order.customer.toLowerCase().includes(searchValue) ||
      order.product.toLowerCase().includes(searchValue)
    );
  });
  return (
    <div className={styles.main}>
      {filteredOrders.length > 0
        ? <ShowOrderTable orders={filteredOrders} deleteOrder={deleteOrder} />
        : <p>No orders Found.</p>}
    </div>
  );
}

export default OrderTable;
