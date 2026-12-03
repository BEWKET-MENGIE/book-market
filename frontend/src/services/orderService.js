
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000/api"
).replace(/\/+$/, "");

const TOKEN_KEY = "evangadi-book-store-token";

async function request(path, options = {}) {
  const token = window.localStorage.getItem(TOKEN_KEY);
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || `Order request failed: ${response.status}`,
    );
  }

  return result;
}

export async function createOrder(order) {
  if (!order || !Array.isArray(order.items) || !order.items.length) {
    throw new Error("At least one order item is required.");
  }

  const customer = order.customer ?? {};
  const result = await request("/orders/checkout", {
    method: "POST",
    body: JSON.stringify({
      items: order.items.map((item) => ({
        bookId: item.bookId ?? item.id,
        format: item.format ?? "PHYSICAL",
        quantity: item.quantity,
      })),
      recipientName: customer.fullName,
      recipientPhone: customer.phone,
      deliveryAddress: customer.address,
      deliveryCity: customer.city,
      deliveryRegion: customer.region,
      deliveryNotes: customer.notes,
    }),
  });
  return result.data ?? result;
}

export async function getMyOrders() {
  const result = await request("/orders/my");
  return result.data ?? result;
}

export async function getOrderById(id) {
  if (!id) {
    throw new Error("An order ID is required.");
  }

  return request(`/orders/${encodeURIComponent(id)}`);
}

export async function initializeOrderPayment(orderNumber) {
  if (!orderNumber) {
    throw new Error("An order number is required to start payment.");
  }

  const result = await request(
    `/payments/orders/${encodeURIComponent(orderNumber)}/initialize`,
    { method: "POST" },
  );
  return result.data ?? result;
}
