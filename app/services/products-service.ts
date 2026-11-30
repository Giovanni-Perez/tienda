"use server";

import { Product, NewProduct } from "@/app/api/products/data";
import { getAllProducts, getAllProductByid } from "@/app/api/products/dataSource";

export async function getProducts(): Promise<Product[]> {
  return await getAllProducts();
}

// PASO 4
// ✔ Qué hace: Función puente, manda la petición del id hacia dataSource
// ➡ SIGUIENTE: Ir a dataSource.ts → getAllProductByid (Paso 5)
export async function getProductById(id: number): Promise<Product | null> {
  return await getAllProductByid(id);
}

export async function searchProduct(q: string): Promise<Product[]> {
  const todos = await getAllProducts();
  const texto = q.toLowerCase();
  return todos.filter(p =>
    p.name.toLowerCase().includes(texto) ||
    p.brand?.toLowerCase().includes(texto)
  )
}

// PASO 14
// ✔ Qué hace: Hago fetch POST para mandar el producto nuevo a la API
// ➡ SIGUIENTE: Ir a api/products/route.ts → POST (Paso 15)
export async function saveProduct(product: NewProduct): Promise<Product> {
  const response = await fetch("process.env.NEXT_PUBLIC_API_BASE_URL", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error(`Error al guardar el producto: ${response.status}`);
  }
  const data = await response.json();
  return data.product as Product;
}

// PASO 9
// ✔ Qué hace: Hago fetch PUT para mandar los cambios del producto editado
// ➡ SIGUIENTE: Ir a api/products/[id]/route.ts → PUT (Paso 10)
export async function updateProduct(id: number, product: NewProduct): Promise<Product> {
	const response = await fetch(`process.env.NEXT_PUBLIC_API_BASE_URL${id}`, {
		method: "PUT",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify(product)
	})

	if(!response.ok){
		throw new Error(`Error al actualizar producto: ${response.status}`)
	}
	return (await response.json()) as Product;
}
