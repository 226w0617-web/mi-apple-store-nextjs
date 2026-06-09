// app/api/productos/route.ts
import { NextResponse } from "next/server";

// Base de datos simulada en memoria del servidor
const CATALOGO_PRIVADO = [
  { id: 201, title: "Samsung Galaxy S23 Ultra", price: 1199.99 },
  { id: 202, title: "Google Pixel 7 Pro", price: 899.00 },
  { id: 203, title: "OnePlus 11 Pro", price: 699.50 },
  { id: 204, title: "Sony WH-1000XM5", price: 349.00 },
  { id: 205, title: "Iphone 15 Pro Max", price: 1199.99 },
];

export async function GET() {
  // Simulamos una respuesta del servidor con nuestro catálogo privado
  return NextResponse.json(CATALOGO_PRIVADO);
}