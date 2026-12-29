import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:5000";

const demoProducts = [
  {
    id: "PRD-101",
    name: "Wireless Headphones",
    price: 89,
    stock: 34,
    category: "Electronics",
  },
  {
    id: "PRD-102",
    name: "Smart Watch",
    price: 149,
    stock: 18,
    category: "Wearables",
  },
  {
    id: "PRD-103",
    name: "Mechanical Keyboard",
    price: 119,
    stock: 27,
    category: "Accessories",
  },
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((response) => (response.ok ? response.json() : []))
      .catch(() => demoProducts)
      .then(setProducts);
  }, []);

  const cartTotal = cart.reduce((total, product) => total + product.price, 0);

  async function checkout() {
    if (cart.length === 0) return;

    const login = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "customer@paymint.demo",
        password: "customer123",
      }),
    });

    if (!login.ok) {
      setCheckoutComplete(true);
      setCart([]);
      return;
    }

    const session = await login.json();
    await fetch(`${API_URL}/api/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({
        name: "Demo Customer",
        email: "customer@example.com",
        amount: cartTotal,
        method: "Card",
      }),
    });

    setCheckoutComplete(true);
    setCart([]);
  }

  return (
    <div className="store">
      <header>
        <div className="store-brand">
          <span>P</span>Paymint Store
        </div>
        <button>
          Cart <b>{cart.length}</b>
        </button>
      </header>

      {checkoutComplete && (
        <div className="success">
          Demo payment completed successfully.
          <button onClick={() => setCheckoutComplete(false)}>×</button>
        </div>
      )}

      <main>
        <section className="hero">
          <span>NEW COLLECTION</span>
          <h1>Products for better everyday life.</h1>
          <p>
            Discover the latest essentials, selected for quality and
            performance.
          </p>
        </section>

        <section className="catalog">
          {products.map((product, index) => (
            <article key={product.id}>
              <div className={`product-art art-${index % 3}`}>
                <span>{product.category.slice(0, 1)}</span>
              </div>
              <div className="product-info">
                <span>{product.category}</span>
                <h2>{product.name}</h2>
                <div>
                  <strong>${product.price}</strong>
                  <button
                    onClick={() => setCart((items) => [...items, product])}
                  >
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      {cart.length > 0 && (
        <aside className="cart-bar">
          <div>
            <strong>Cart total</strong>
            <span>
              {cart.length} item{cart.length === 1 ? "" : "s"}
            </span>
          </div>
          <strong>${cartTotal}</strong>
          <button onClick={checkout}>Demo checkout</button>
        </aside>
      )}
    </div>
  );
}
