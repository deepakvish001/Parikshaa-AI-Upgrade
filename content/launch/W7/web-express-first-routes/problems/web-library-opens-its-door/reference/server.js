import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the Sonpur village library");
});

app.get("/hours", (req, res) => {
  res.send("Open 8 am to 8 pm, closed on Monday");
});

app.get("/fee", (req, res) => {
  res.send("A library card costs ₹30 a year");
});

app.listen(process.env.PORT, () => console.log("The library is open"));
