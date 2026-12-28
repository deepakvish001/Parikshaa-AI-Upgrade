import express from "express";

const app = express();

const texts = {
  "/": "Welcome to the Sonpur village library",
  "/hours": "Open 8 am to 8 pm, closed on Monday",
  "/fee": "A library card costs ₹30 a year",
};

app.use((req, res) => {
  if (req.method === "GET" && Object.hasOwn(texts, req.url)) {
    res.send(texts[req.url]);
  } else {
    res.status(404).send("Not found");
  }
});

app.listen(process.env.PORT, () => console.log("The library is open"));
