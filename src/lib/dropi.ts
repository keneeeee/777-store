export type DropiProduct = {
  externalId: string;
  name: string;
  price: number;
  stock: number;
};

export type DropiOrder = {
  customer: {
    name: string;
    phone: string;
    address: string;
    city: string;
  };
  items: Array<{ externalId: string; quantity: number }>;
};

export async function syncDropiCatalog(): Promise<DropiProduct[]> {
  if (!process.env.DROPI_API_URL || !process.env.DROPI_API_KEY) {
    return [];
  }

  const response = await fetch(`${process.env.DROPI_API_URL}/products`, {
    headers: { Authorization: `Bearer ${process.env.DROPI_API_KEY}` },
    next: { revalidate: 900 },
  });

  if (!response.ok) throw new Error("No fue posible sincronizar el catálogo con Dropi");
  return response.json();
}

export async function createDropiOrder(order: DropiOrder) {
  if (!process.env.DROPI_API_URL || !process.env.DROPI_API_KEY) {
    throw new Error("Configura las credenciales de Dropi antes de crear pedidos");
  }

  const response = await fetch(`${process.env.DROPI_API_URL}/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.DROPI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });

  if (!response.ok) throw new Error("Dropi rechazó el pedido");
  return response.json();
}
