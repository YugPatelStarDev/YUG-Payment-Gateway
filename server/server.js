import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import fs from "node:fs/promises";

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET =
  process.env.JWT_SECRET || "college-demo-secret-change-in-production";
const dataFile = new URL("data.json", import.meta.url);

app.use(
  cors({
    origin: ["http://127.0.0.1:5173", "http://localhost:5173"],
  }),
);
app.use(express.json());

async function readData() {
  try {
    const contents = await fs.readFile(dataFile, "utf8");
    return JSON.parse(contents);
  } catch {
    return { users: [], products: [], payments: [] };
  }
}

async function writeData(data) {
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
}

function auth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", gateway: "demo-sandbox" });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const data = await readData();
  const user = data.users.find((item) => item.email === email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: "8h" },
  );
  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

app.get("/api/payments", auth, async (_req, res) => {
  const data = await readData();
  res.json(data.payments);
});

app.post("/api/payments", auth, async (req, res) => {
  const { name, email, amount, method } = req.body;

  if (!name || !amount || Number(amount) <= 0) {
    return res
      .status(400)
      .json({ message: "Customer name and a valid amount are required" });
  }

  const data = await readData();
  const id = `PAY-${1049 + data.payments.length}`;
  const payment = {
    id,
    customerId: `CUS-${String(10 + data.payments.length).padStart(3, "0")}`,
    name,
    email: email || `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
    amount: Number(amount),
    status: "Processing",
    method:
      method === "Card" ? "VISA" : (method || "VISA").slice(0, 4).toUpperCase(),
    time: "Just now",
    color: "#b6b9d9",
  };

  data.payments.unshift(payment);
  await writeData(data);

  setTimeout(async () => {
    const latest = await readData();
    const record = latest.payments.find((item) => item.id === id);

    if (record) {
      record.status = "Successful";
      record.time = "Just now";
      await writeData(latest);
    }
  }, 1200);

  res.status(201).json(payment);
});

app.post("/api/payments/:id/refund", auth, async (req, res) => {
  const data = await readData();
  const payment = data.payments.find((item) => item.id === req.params.id);

  if (!payment) {
    return res.status(404).json({ message: "Payment not found" });
  }

  if (payment.status !== "Successful") {
    return res
      .status(400)
      .json({ message: "Only successful payments can be refunded" });
  }

  payment.status = "Refunded";
  await writeData(data);
  res.json(payment);
});

app.get("/api/products", auth, async (_req, res) => {
  const data = await readData();
  res.json(data.products);
});

app.post("/api/products", auth, async (req, res) => {
  const { name, price, stock, category } = req.body;

  if (!name || Number(price) <= 0) {
    return res
      .status(400)
      .json({ message: "Name and a valid price are required" });
  }

  const data = await readData();
  const product = {
    id: `PRD-${100 + data.products.length + 1}`,
    name,
    price: Number(price),
    stock: Number(stock) || 0,
    category: category || "General",
  };

  data.products.push(product);
  await writeData(data);
  res.status(201).json(product);
});

app.delete("/api/products/:id", auth, async (req, res) => {
  const data = await readData();
  data.products = data.products.filter((item) => item.id !== req.params.id);
  await writeData(data);
  res.status(204).end();
});

app.get("/api/customers", auth, async (_req, res) => {
  const data = await readData();
  const customers = new Map();

  data.payments.forEach((payment) => {
    const existing = customers.get(payment.email) || {
      id: payment.customerId,
      name: payment.name,
      email: payment.email,
      spent: 0,
      payments: 0,
    };

    existing.spent += payment.status === "Successful" ? payment.amount : 0;
    existing.payments += 1;
    customers.set(payment.email, existing);
  });

  res.json([...customers.values()]);
});

app.get("/api/reports", auth, async (_req, res) => {
  const data = await readData();
  const successful = data.payments.filter(
    (item) => item.status === "Successful",
  );

  res.json({
    revenue: successful.reduce((sum, item) => sum + item.amount, 0),
    transactionCount: data.payments.length,
    successfulCount: successful.length,
    refundedCount: data.payments.filter((item) => item.status === "Refunded")
      .length,
    successRate: data.payments.length
      ? Math.round((successful.length / data.payments.length) * 100)
      : 0,
  });
});

app.listen(PORT, () => {
  console.log(`Paymint API running on http://127.0.0.1:${PORT}`);
});
