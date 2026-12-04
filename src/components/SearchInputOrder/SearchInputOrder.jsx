import styles from "./searchInputOrder.module.css";
function SearchInputOrder({ searchTerm, setSearchTerm }) {
  const handleInput = e => {
    setSearchTerm(e.target.value);
  };
  return (
    <div className={styles.searchHeader}>
      <input
        type="text"
        placeholder="Search"
        value={searchTerm}
        onChange={handleInput}
      />
      <p>ORDERED</p>
    </div>
  );
}

export default SearchInputOrder;
