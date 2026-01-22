require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT;
const User = require("./models/userModal");
const databaseConn = require("./db/index");

app.use(express.json());

app.get("/", (req, res) => {
  return res
    .status(200)
    .json({ message: `Docker Hello World ${process.env.NODE_ENV}` });
});

app.get("/data", async (req, res) => {
  try {
    const response = await User.find({});
    return res.status(200).json({ data: response });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.post("/data", async (req, res) => {
  try {
    const {data} = req.body;
    console.log("Received Data:", data); 
    const newUser = await User.create(data);
    console.log("New User Created:", newUser);
    return res.status(200).json({ data: newUser });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// Database Connection
databaseConn()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Listening on PORT ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database Connection Failed:", err);
  });
