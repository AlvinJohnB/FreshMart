import { useContext } from "react";
import UserOrders from "../components/UserOrders";
import OrdersAdminView from "../components/OrdersAdminView";
import UserContext from "../context/UserContext";

function Orders() {
  const { user } = useContext(UserContext);

  return (
    <div>{user && user.isAdmin ? <OrdersAdminView /> : <UserOrders />}</div>
  );
}

export default Orders;
