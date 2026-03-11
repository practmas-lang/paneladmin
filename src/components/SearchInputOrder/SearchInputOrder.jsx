import { useState } from "react";
import styles from "./searchInputOrder.module.css";
function SearchInputOrder() {
  const [searchTerms, setSearchTerms] = useState("");
  const handleInput = e => {
    setSearchTerms(e.target.value);
  };
  return (
    <div className={styles.searchHeader}>
      <input
        type="text"
        placeholder="Search"
        value={searchTerms}
        onChange={e => handleInput(e)}
      />
      <p>ORDERED</p>
    </div>
  );
}

export default SearchInputOrder;
