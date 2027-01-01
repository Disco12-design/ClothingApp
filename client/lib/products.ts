import axios from "axios";
import { API_URL } from "@/constants/api";
import { Product } from "@/constants/types";

export async function getProducts(): Promise<Product[]> {
  const response = await axios.get(`${API_URL}/products`, { params: { limit: 1000 } });
  return response.data.data as Product[];
}

export async function getProduct(id: string): Promise<Product> {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data.data as Product;
}
