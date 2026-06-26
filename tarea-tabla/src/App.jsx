import { ProductTable } from "./components/ProductTable";

export default function App() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Tarea: Consumir API</h1>
      {/* Aquí estamos insertando el componente que acabas de crear */}
      <ProductTable />
    </main>
  );
}