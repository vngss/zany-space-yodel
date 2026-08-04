const URL = "https://fakestoreapi.com/products";

export async function getProducts() {
  const response = await fetch(URL);

  if (!response.ok) {
    throw new Error("Não foi possível carregar os produtos.");
  }

  return response.json();
}