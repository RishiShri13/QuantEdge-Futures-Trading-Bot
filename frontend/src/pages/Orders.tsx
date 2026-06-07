import OrderHistory from "../components/OrderHistory";

function Orders() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-8">
        Order Management
      </h1>

      <OrderHistory />
    </>
  );
}

export default Orders;