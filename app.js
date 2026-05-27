import express from "express";
const app = express();
export default app;

import employees from "#db/employees";
import employeesRouter from "#api/employees";

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// Routers
app.use("/employees", employeesRouter);

// Catch-all error-handling middleware
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
