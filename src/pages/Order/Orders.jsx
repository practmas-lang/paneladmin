import OrderTable from "../../components/OrderTable/OrderTable";
import SearchInputOrder from "../../components/SearchInputOrder/SearchInputOrder";

function Orders() {
  return (
    <div>
      <SearchInputOrder />
      <OrderTable />
    </div>
  );
}

export default Orders;
