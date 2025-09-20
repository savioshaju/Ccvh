import express from "express";
import productRouter from "./routes/productRouter.js";
import dotenv from "dotenv";
dotenv.config()
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

// 🔥 Dirty inline logger
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.url}`);
  console.log("Body:", req.body);


  const oldSend = res.send;
  res.send = function (data) {
    console.log("⬅️ Response:", data.toString());
    oldSend.apply(res, arguments);
  };

  next();
});

// Routes
app.use("/products", productRouter);


app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
