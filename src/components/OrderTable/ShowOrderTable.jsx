import styles from "./showOrderTable.module.css";
function ShowOrderTable({ orders, deleteOrder }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Product</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {orders.map(order =>
          <tr key={order.id}>
            <td>
              {order.customer}
            </td>
            <td>
              {order.product}
            </td>
            <td>
              {order.amount}
            </td>
            <td>
              <span
                className={
                  order.status === "pending" ? styles.pending : styles.completed
                }
              >
                {order.status}
              </span>
            </td>
            <td>
              {order.date}
            </td>
            <td>
              <button
                onClick={() => deleteOrder(order.id)}
                className={styles.deleteBtn}
              >
                Delete
              </button>
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default ShowOrderTable;
