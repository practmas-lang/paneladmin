import { useState } from "react";
import OrderTable from "../../components/OrderTable/OrderTable";
import SearchInputOrder from "../../components/SearchInputOrder/SearchInputOrder";

function Orders() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div>
      <SearchInputOrder searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <OrderTable searchTerm={searchTerm} />
    </div>
  );
}

export default Orders;
