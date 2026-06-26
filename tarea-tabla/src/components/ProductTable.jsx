import { useState, useEffect } from "react";

export function ProductTable() {
  // 1. Estado para almacenar los productos. Empieza como un arreglo vacío.
  const [products, setProducts] = useState([]);

  // 2. useEffect para ejecutar la llamada a la API al cargar el componente.
  useEffect(() => {
    // Usamos fetch para consultar el endpoint
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json()) // Convertimos la respuesta a formato JSON
      .then((data) => {
        setProducts(data); // Actualizamos nuestro estado con los datos recibidos
      })
      .catch((error) => console.error("Error al cargar los productos:", error));
  }, []); // El arreglo vacío [] asegura que la petición se haga SOLO UNA VEZ.

  // 3. Renderizado de la interfaz gráfica (la tabla)
  return (
    <div>
      <h2>Lista de Productos de la API</h2>
      
      {/* Etiqueta HTML estándar para tablas, con un poco de estilo básico */}
      <table border="1" style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
        
        {/* Encabezados de la tabla */}
        <thead style={{ backgroundColor: "#f6f7f9" }}>
          <tr>
            <th style={{ padding: "8px" }}>Título</th>
            <th style={{ padding: "8px" }}>Precio</th>
            <th style={{ padding: "8px" }}>Categoría</th>
          </tr>
        </thead>
        
        {/* Cuerpo de la tabla */}
        <tbody>
          {/* Usamos .map() para iterar sobre nuestro estado 'products' */}
          {products.map((product) => (
            // Es obligatorio poner un 'key' único al generar listas en React
            <tr key={product.id}>
              <td style={{ padding: "8px" }}>{product.title}</td>
              <td style={{ padding: "8px" }}>${product.price}</td>
              <td style={{ padding: "8px" }}>{product.category}</td>
            </tr>
          ))}
        </tbody>
        
      </table>
    </div>
  );
}