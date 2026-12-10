import "./App.css";
import { useState, useMemo } from "react";

function App() {
  const [count, setCount] = useState(0);

  const products = [
    {
      id: 1,
      name: "Ноутбук Apple MacBook Air M3",
      price: 54999,
      category: "Ноутбуки",
      inStock: true,
    },
    {
      id: 2,
      name: "Смартфон Samsung Galaxy S24",
      price: 38999,
      category: "Смартфони",
      inStock: false,
    },
    {
      id: 3,
      name: "Навушники Sony WH-1000XM5",
      price: 14500,
      category: "Аудіо",
      inStock: true,
    },
    {
      id: 4,
      name: 'Монітор LG UltraGear 27"',
      price: 12999,
      category: "Монітори",
      inStock: true,
    },
  ];

  const inStockCount = useMemo(() => {
    const result = products.filter((item) => item.inStock);
    return result.length;
  }, [products]);

  const outOfStock = products.filter((item) => !item.inStock).length;

  const increamtCounter = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <div>
        <span>кількість в наявності - {inStockCount}</span>
        {" |||| "}
        <span>кількість не в наявності - {outOfStock}</span>
      </div>

      <div>
        <h2>Список товарів</h2>
        <ul>
          {products.map((product) => {
            return (
              <li key={product.id}>
                <h2>
                  {product.name} - Price: {product.price} грн.
                </h2>
                <p>{product.category}</p>
                <span>
                  {product.inStock ? "в наявності" : "не в наявності"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <p>{count}</p>
        <button type="button" onClick={increamtCounter}>
          Збільшити
        </button>
      </div>
    </>
  );
}

export default App;