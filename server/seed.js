import fs from "node:fs/promises";
import bcrypt from "bcryptjs";

const data = {
  users: [
    {
      id: "USR-001",
      name: "Jordan Davis",
      email: "admin@paymint.demo",
      password: await bcrypt.hash("admin123", 10),
      role: "admin",
    },
    {
      id: "USR-002",
      name: "Demo Customer",
      email: "customer@paymint.demo",
      password: await bcrypt.hash("customer123", 10),
      role: "customer",
    },
  ],
  products: [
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
  ],
  payments: [
    {
      id: "PAY-1048",
      customerId: "CUS-001",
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
      customerId: "CUS-002",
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
      customerId: "CUS-003",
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
      customerId: "CUS-004",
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
      customerId: "CUS-005",
      name: "Emma Davis",
      email: "emma@example.com",
      amount: 1560,
      status: "Refunded",
      method: "MC",
      time: "35 min ago",
      color: "#c4bb9d",
    },
  ],
};

await fs.mkdir(new URL(".", import.meta.url), { recursive: true });
await fs.writeFile(
  new URL("data.json", import.meta.url),
  JSON.stringify(data, null, 2),
);
console.log("Seed data created.");
