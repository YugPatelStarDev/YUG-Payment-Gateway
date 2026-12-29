import { useEffect, useMemo, useState } from "react";

const API = "http://127.0.0.1:5000";

const icons = {
  grid: "▦",
  cards: "▤",
  users: "♙",
  bag: "▰",
  chart: "⌁",
  settings: "⚙",
  help: "?",
  search: "⌕",
  bell: "♢",
};

const seedPayments = [
  {
    id: "PAY-1048",
    name: "Olivia Martin",
    email: "olivia@example.com",
    amount: 2450,
    status: "Successful",
    method: "VISA",
    time: "2 min ago",
    color: "#e0b995",
  },
  {
    id: "PAY-1047",
    name: "Jackson Lee",
    email: "jackson@example.com",
    amount: 1800,
    status: "Processing",
    method: "MC",
    time: "8 min ago",
    color: "#a6b7de",
  },
  {
    id: "PAY-1046",
    name: "Sophia Brown",
    email: "sophia@example.com",
    amount: 3200,
    status: "Successful",
    method: "VISA",
    time: "14 min ago",
    color: "#c7aebd",
  },
  {
    id: "PAY-1045",
    name: "Noah Wilson",
    email: "noah@example.com",
    amount: 890,
    status: "Failed",
    method: "UPI",
    time: "21 min ago",
    color: "#9ebfad",
  },
  {
    id: "PAY-1044",
    name: "Emma Davis",
    email: "emma@example.com",
    amount: 1560,
    status: "Refunded",
    method: "MC",
    time: "35 min ago",
    color: "#c4bb9d",
  },
];

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function Logo() {
  return (
    <div className="brand">
      <div className="brand-mark">
        <span>P</span>
      </div>
      <span>Paymint</span>
    </div>
  );
}

function Sidebar({ active, setActive }) {
  const items = [
    ["Overview", "grid"],
    ["Payments", "cards"],
    ["Customers", "users"],
    ["Products", "bag"],
    ["Reports", "chart"],
  ];
  return (
    <aside className="sidebar">
      <Logo />
      <nav>
        {items.map(([label, icon]) => (
          <button
            key={label}
            className={active === label ? "nav-item active" : "nav-item"}
            onClick={() => setActive(label)}
          >
            <span className="nav-icon">{icons[icon]}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <button className="nav-item">
          <span className="nav-icon">{icons.settings}</span>
          <span>Settings</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">{icons.help}</span>
          <span>Help center</span>
        </button>
        <div className="profile">
          <div className="avatar">JD</div>
          <div>
            <strong>Jordan Davis</strong>
            <small>Administrator</small>
          </div>
          <button className="more">•••</button>
        </div>
      </div>
    </aside>
  );
}

function Chart() {
  return (
    <div className="chart-wrap">
      <svg viewBox="0 0 660 210" role="img" aria-label="Revenue chart">
        <defs>
          <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6c72f9" stopOpacity=".28" />
            <stop offset="100%" stopColor="#6c72f9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 70, 115, 160, 205].map((y) => (
          <line key={y} x1="0" y1={y} x2="660" y2={y} className="grid-line" />
        ))}
        <path
          d="M0 180 C45 170,70 148,105 155 S165 125,205 130 S265 88,300 105 S360 130,395 95 S455 68,490 78 S545 28,575 48 S625 44,660 18 L660 210 L0 210 Z"
          fill="url(#area)"
        />
        <path
          d="M0 180 C45 170,70 148,105 155 S165 125,205 130 S265 88,300 105 S360 130,395 95 S455 68,490 78 S545 28,575 48 S625 44,660 18"
          fill="none"
          stroke="#6c72f9"
          strokeWidth="3"
        />
        <circle
          cx="490"
          cy="78"
          r="5"
          fill="#fff"
          stroke="#6c72f9"
          strokeWidth="3"
        />
      </svg>
      <div className="chart-tooltip">
        <span>Dec 18</span>
        <strong>$18,450</strong>
      </div>
      <div className="chart-days">
        <span>Dec 1</span>
        <span>Dec 5</span>
        <span>Dec 10</span>
        <span>Dec 15</span>
        <span>Dec 20</span>
        <span>Dec 25</span>
        <span>Dec 30</span>
      </div>
    </div>
  );
}

function PaymentModal({ onClose, onCreate }) {
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [method, setMethod] = useState("Card");

  function submit(event) {
    event.preventDefault();
    if (!amount || !name) return;
    onCreate({
      name,
      amount: Number(amount),
      method,
      email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
    });
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">NEW TRANSACTION</span>
            <h2>Create payment</h2>
          </div>
          <button type="button" onClick={onClose}>
            ×
          </button>
        </div>
        <label>
          Customer name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Alex Morgan"
            required
          />
        </label>
        <label>
          Amount <span>(USD)</span>
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            type="number"
            min="1"
            placeholder="0.00"
            required
          />
        </label>
        <label>
          Payment method
          <select
            value={method}
            onChange={(event) => setMethod(event.target.value)}
          >
            <option>Card</option>
            <option>UPI</option>
            <option>Bank transfer</option>
            <option>Wallet</option>
          </select>
        </label>
        <button className="primary full" type="submit">
          Create payment
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("Overview");
  const [payments, setPayments] = useState(seedPayments);
  const [modal, setModal] = useState(false);
  const [range, setRange] = useState("Last 30 days");
  const [token, setToken] = useState("");
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [reports, setReports] = useState(null);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    async function connect() {
      try {
        const login = await fetch(`${API}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: "admin@paymint.demo",
            password: "admin123",
          }),
        });
        if (!login.ok) throw new Error("Backend is not initialized");
        const session = await login.json();
        setToken(session.token);
        const auth = { Authorization: `Bearer ${session.token}` };
        const [paymentRes, customerRes, productRes, reportRes] =
          await Promise.all([
            fetch(`${API}/api/payments`, { headers: auth }),
            fetch(`${API}/api/customers`, { headers: auth }),
            fetch(`${API}/api/products`, { headers: auth }),
            fetch(`${API}/api/reports`, { headers: auth }),
          ]);
        setPayments(await paymentRes.json());
        setCustomers(await customerRes.json());
        setProducts(await productRes.json());
        setReports(await reportRes.json());
      } catch {
        setApiError("Demo API offline. Run npm run dev.");
      }
    }

    connect();
  }, []);

  const total = useMemo(
    () =>
      payments
        .filter((payment) => payment.status === "Successful")
        .reduce((sum, payment) => sum + payment.amount, 0),
    [payments],
  );

  async function refreshData(authToken = token) {
    const headers = { Authorization: `Bearer ${authToken}` };
    const [paymentRes, customerRes, reportRes] = await Promise.all([
      fetch(`${API}/api/payments`, { headers }),
      fetch(`${API}/api/customers`, { headers }),
      fetch(`${API}/api/reports`, { headers }),
    ]);
    setPayments(await paymentRes.json());
    setCustomers(await customerRes.json());
    setReports(await reportRes.json());
  }

  async function createPayment(payment) {
    if (token) {
      const response = await fetch(`${API}/api/payments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payment),
      });
      if (response.ok) {
        await refreshData();
        setModal(false);
        setTimeout(() => refreshData(), 1400);
        return;
      }
    }
    setPayments((current) => [
      {
        id: `PAY-${1050 - current.length}`,
        ...payment,
        status: "Processing",
        time: "Just now",
        color: "#b6b9d9",
      },
      ...current,
    ]);
    setModal(false);
  }

  async function refundPayment(id) {
    if (!token) return;
    const response = await fetch(`${API}/api/payments/${id}/refund`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (response.ok) await refreshData();
  }

  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} />
      <main>
        <header className="topbar">
          <div>
            <span className="eyebrow">DASHBOARD</span>
            <h1>{active}</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Search">
              {icons.search}
            </button>
            <button
              className="icon-button notification"
              aria-label="Notifications"
            >
              {icons.bell}
              <i />
            </button>
            <button className="primary" onClick={() => setModal(true)}>
              <span>＋</span> Create payment
            </button>
          </div>
        </header>

        {apiError && <div className="api-warning">{apiError}</div>}
        {active === "Payments" ? (
          <section className="panel table-panel workspace-table">
            <div className="panel-head">
              <div>
                <span className="eyebrow">TRANSACTIONS</span>
                <h2>All payments</h2>
              </div>
              <button className="primary" onClick={() => setModal(true)}>
                ＋ Create payment
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Payment ID</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment.id}>
                      <td>
                        <strong>{payment.name}</strong>
                        <small className="table-email">{payment.email}</small>
                      </td>
                      <td className="mono">{payment.id}</td>
                      <td>
                        <strong>{formatMoney(payment.amount)}</strong>
                      </td>
                      <td>{payment.method}</td>
                      <td>
                        <span
                          className={`status ${payment.status.toLowerCase()}`}
                        >
                          <i />
                          {payment.status}
                        </span>
                      </td>
                      <td>
                        {payment.status === "Successful" ? (
                          <button
                            className="refund-button"
                            onClick={() => refundPayment(payment.id)}
                          >
                            Refund
                          </button>
                        ) : (
                          <span className="muted">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : active === "Customers" ? (
          <section className="panel table-panel workspace-table">
            <div className="panel-head">
              <div>
                <span className="eyebrow">DATABASE</span>
                <h2>Customer records</h2>
              </div>
            </div>
            <div className="card-grid">
              {(customers.length
                ? customers
                : seedPayments.map((payment) => ({
                    id: payment.id,
                    name: payment.name,
                    email: payment.email,
                    spent: payment.amount,
                    payments: 1,
                  }))
              ).map((customer) => (
                <article className="data-card" key={customer.email}>
                  <div className="customer-avatar">
                    {customer.name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </div>
                  <strong>{customer.name}</strong>
                  <small>{customer.email}</small>
                  <div className="data-card-foot">
                    <span>{customer.payments} payments</span>
                    <strong>{formatMoney(customer.spent)}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : active === "Products" ? (
          <section className="panel table-panel workspace-table">
            <div className="panel-head">
              <div>
                <span className="eyebrow">CATALOG</span>
                <h2>Products</h2>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(products.length
                    ? products
                    : [
                        {
                          id: "PRD-101",
                          name: "Wireless Headphones",
                          category: "Electronics",
                          price: 89,
                          stock: 34,
                        },
                        {
                          id: "PRD-102",
                          name: "Smart Watch",
                          category: "Wearables",
                          price: 149,
                          stock: 18,
                        },
                      ]
                  ).map((product) => (
                    <tr key={product.id}>
                      <td>
                        <strong>{product.name}</strong>
                        <small className="table-email">{product.id}</small>
                      </td>
                      <td>{product.category}</td>
                      <td>
                        <strong>{formatMoney(product.price)}</strong>
                      </td>
                      <td>{product.stock}</td>
                      <td>
                        <span className="status successful">
                          <i />
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : active === "Reports" ? (
          <section className="reports-grid">
            <article className="stat-card">
              <div className="stat-label">
                <span>Recorded revenue</span>
              </div>
              <strong>{formatMoney(reports?.revenue ?? total)}</strong>
            </article>
            <article className="stat-card">
              <div className="stat-label">
                <span>Successful payments</span>
              </div>
              <strong>{reports?.successfulCount ?? 2}</strong>
            </article>
            <article className="stat-card">
              <div className="stat-label">
                <span>Refunded payments</span>
              </div>
              <strong>{reports?.refundedCount ?? 1}</strong>
            </article>
            <article className="stat-card">
              <div className="stat-label">
                <span>Success rate</span>
              </div>
              <strong>{reports?.successRate ?? 68}%</strong>
            </article>
          </section>
        ) : (
          <>
            <section className="stats-grid">
              <article className="stat-card">
                <div className="stat-label">
                  <span>Net revenue</span>
                  <span className="trend up">↗ 12.5%</span>
                </div>
                <strong>{formatMoney(total + 48000)}</strong>
                <small>vs. $42,690 last period</small>
              </article>
              <article className="stat-card">
                <div className="stat-label">
                  <span>Successful payments</span>
                  <span className="trend up">↗ 8.2%</span>
                </div>
                <strong>1,248</strong>
                <small>97.8% success rate</small>
              </article>
              <article className="stat-card">
                <div className="stat-label">
                  <span>Avg. transaction</span>
                  <span className="trend down">↘ 2.4%</span>
                </div>
                <strong>$86.40</strong>
                <small>vs. $88.52 last period</small>
              </article>
            </section>

            <section className="content-grid">
              <article className="panel revenue-panel">
                <div className="panel-head">
                  <div>
                    <span className="eyebrow">PERFORMANCE</span>
                    <h2>Revenue overview</h2>
                  </div>
                  <select
                    value={range}
                    onChange={(event) => setRange(event.target.value)}
                  >
                    <option>Last 30 days</option>
                    <option>Last 7 days</option>
                    <option>This year</option>
                  </select>
                </div>
                <Chart />
              </article>
              <article className="panel activity-panel">
                <div className="panel-head">
                  <div>
                    <span className="eyebrow">BREAKDOWN</span>
                    <h2>Payment methods</h2>
                  </div>
                  <button className="more">•••</button>
                </div>
                <div className="donut-row">
                  <div className="donut">
                    <div>
                      <strong>68%</strong>
                      <small>Cards</small>
                    </div>
                  </div>
                  <div className="method-list">
                    <div>
                      <span>
                        <i className="dot purple" />
                        Cards
                      </span>
                      <strong>68%</strong>
                    </div>
                    <div>
                      <span>
                        <i className="dot blue" />
                        Bank
                      </span>
                      <strong>21%</strong>
                    </div>
                    <div>
                      <span>
                        <i className="dot peach" />
                        Wallet
                      </span>
                      <strong>11%</strong>
                    </div>
                  </div>
                </div>
              </article>
            </section>

            <section className="panel table-panel">
              <div className="panel-head">
                <div>
                  <span className="eyebrow">ACTIVITY</span>
                  <h2>Recent payments</h2>
                </div>
                <button
                  className="text-button"
                  onClick={() => setActive("Payments")}
                >
                  View all <span>→</span>
                </button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Payment ID</th>
                      <th>Amount</th>
                      <th>Method</th>
                      <th>Status</th>
                      <th>Time</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {payments.slice(0, 5).map((payment) => (
                      <tr key={payment.id}>
                        <td>
                          <div className="customer">
                            <div
                              className="customer-avatar"
                              style={{ background: payment.color }}
                            >
                              {payment.name
                                .split(" ")
                                .map((name) => name[0])
                                .join("")}
                            </div>
                            <div>
                              <strong>{payment.name}</strong>
                              <small>{payment.email}</small>
                            </div>
                          </div>
                        </td>
                        <td className="mono">{payment.id}</td>
                        <td>
                          <strong>{formatMoney(payment.amount)}</strong>
                        </td>
                        <td>
                          <span
                            className={`method ${payment.method.toLowerCase()}`}
                          >
                            {payment.method}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`status ${payment.status.toLowerCase()}`}
                          >
                            <i />
                            {payment.status}
                          </span>
                        </td>
                        <td className="muted">{payment.time}</td>
                        <td>
                          {payment.status === "Successful" ? (
                            <button
                              className="row-more"
                              title="Refund payment"
                              onClick={() => refundPayment(payment.id)}
                            >
                              ↩
                            </button>
                          ) : (
                            <span>—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </main>
      {modal && (
        <PaymentModal
          onClose={() => setModal(false)}
          onCreate={createPayment}
        />
      )}
    </div>
  );
}
