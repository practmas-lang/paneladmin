import { useState } from "react";
import styles from "./showOrderTable.module.css";
function ShowOrderTable({ orders, deleteOrder }) {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteOrder(selectedOrder.id).unwrap();
      setSelectedOrder(null);
    } catch (error) {
      console.log("Failed to delet order", error);
    } finally {
      setIsDeleting(false);
    }
  };
  return (
     <>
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
                onClick={() => setSelectedOrder(order)}
                className={styles.deleteBtn}
              >
                Delete
              </button>
            </td>
          </tr>
        )}
      </tbody>
    </table>
    {selectedOrder &&(
      <div className={styles.modalOverlay}>
        <div className={styles.modal}>
          <h3>Delete Order</h3>
          <p>Are You sure you want to delet the order of <strong>{selectedOrder.customer}</strong></p>
          <div className={styles.modalActions}>
            <button
            onClick={()=>setSelectedOrder(null)}
            disabled={isDeleting}
            className={styles.cancelBtn}>
              Cancel
            </button>
            <button onClick={handleDelete} disabled={isDeleting} className={styles.confirmBtn}>{isDeleting?'Deleting...':'Confirm Delete'}</button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}

export default ShowOrderTable;
