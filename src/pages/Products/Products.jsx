import { useState } from "react";
import {
  useDeleteProductMutation,
  useGetProductsQuery
} from "../../redux/productApi";
import styles from "./Products.module.css";

function Products() {
  const { data: products = [], isLoading, error } = useGetProductsQuery();

  const [
    deleteProduct,
    { isLoading: isDeleting, error: deleteError }
  ] = useDeleteProductMutation();

  const [selectedProduct, setSelectedProduct] = useState(null);

  const inStock = products.filter(product => product.stock > 0).length;
  const outOfStock = products.length - inStock;

  const handleDelete = async () => {
    try {
      await deleteProduct(selectedProduct.id).unwrap();
      setSelectedProduct(null);
    } catch (err) {
      console.error("Failed to delete product:", err);
    }
  };

  if (isLoading) {
    return <p className={styles.message}>Loading products...</p>;
  }

  if (error) {
    return <p className={styles.error}>Failed to load products.</p>;
  }

  return (
    <div className={styles.productsPage}>
      <div className={styles.header}>
        <div>
          <h1>Products</h1>
          <p>Manage and monitor your products</p>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span>Total Products</span>
          <h2>
            {products.length}
          </h2>
        </div>

        <div className={styles.statCard}>
          <span>In Stock</span>
          <h2>
            {inStock}
          </h2>
        </div>

        <div className={styles.statCard}>
          <span>Out of Stock</span>
          <h2>
            {outOfStock}
          </h2>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <div className={styles.tableHeader}>
          <h2>All Products</h2>
          <span>
            {products.length} products
          </span>
        </div>

        {products.length === 0
          ? <p className={styles.message}>No products available.</p>
          : <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map(product =>
                    <tr key={product.id}>
                      <td className={styles.productName}>
                        {product.title}
                      </td>
                      <td>
                        {product.category}
                      </td>
                      <td>
                        ${product.price.toLocaleString()}
                      </td>
                      <td>
                        {product.stock}
                      </td>
                      <td>
                        <span
                          className={`${styles.stockBadge} ${product.stock > 0
                            ? styles.available
                            : styles.unavailable}`}
                        >
                          {product.stock > 0 ? "In Stock" : "Out of Stock"}
                        </span>
                      </td>
                      <td>
                        <button
                          className={styles.deleteButton}
                          onClick={() => setSelectedProduct(product)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>}
      </div>

      {selectedProduct &&
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Delete Product</h3>

            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedProduct.title}</strong>?
            </p>

            {deleteError &&
              <p className={styles.error}>Failed to delete product.</p>}

            <div className={styles.modalActions}>
              <button
                className={styles.cancelButton}
                onClick={() => setSelectedProduct(null)}
                disabled={isDeleting}
              >
                Cancel
              </button>

              <button
                className={styles.confirmButton}
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>}
    </div>
  );
}

export default Products;
