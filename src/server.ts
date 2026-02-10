import express from "express";
import dotenv from "dotenv";
import routes from "./routes";

dotenv.config();
const app = express();
app.use(express.json());
app.use("/api", routes);

app.use((err: any, _req: any, res: any, _next: any) => {
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);

export default app;
