import express from "express";

const app = express(); //create an express application

app.use(express.json()); //middleware to parse json request body

// routes imports
import userRoutes from "./routes/user.route.js";

// routes declarations
app.use("/api/v1/users", userRoutes);

// example routes: http://localhost:4000/api/v1/users/register


export default app;