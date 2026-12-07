type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
  const urgencyFee = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return { subtotal, deliveryCost, urgencyFee, total };
}

function validateOrder(order: Order): string | null {
  if (order.productName.trim() === "") {
    return "название товара не должно быть пустым";
  }

  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
  const { subtotal, deliveryCost, urgencyFee, total } = calculateOrder(order);

  console.log(
    `${order.productName} | подытог: ${subtotal} | доставка: ${deliveryCost}` +
      ` | срочность: ${urgencyFee} | итого: ${total}`,
  );
}

const stickerOrder: Order = {
  productName: "Набор стикеров",
  unitPrice: 250,
  quantity: 4,
  deliveryMethod: "pickup",
  isUrgent: false,
};

const shirtOrder: Order = {
  productName: "Футболка",
  unitPrice: 1200,
  quantity: 2,
  deliveryMethod: "courier",
  isUrgent: true,
};

printOrder(stickerOrder);
printOrder(shirtOrder);
