import 'dotenv/config';
const express = require("express");
const env = require("dotenv");config();
const app = express();
const port = process.env.PORT || 3000;
app.use(express,json());
import logger from '../utils/logger';
import morgan from 'morgan';

let teaData = [];
let nextId = 1;

app.post("/teas", () => {
  const { name, price } = req.body;
  const newTea = { id: nextId++, name, price };
  teaData.push(newTea);
  res.status(201).json(newTea);
});

const morganFormat = ":method :url :status :response-time ms";

app.get("/teas", (req, res) => {
  res.status(200).send(teaData);
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/teas/:id", (req, res) => {
  const teaId = parseInt(req.params.id);

  if (!tea) {
    return res.status(404).send("Tea not found");
  }
  res.status(200).send(tea);
});

app.put("/teas/:id", (req, res) => {
  const tea = teaData.find((t) => t.id === parseInt(req.params.id));
});

app.delete("/teas/:id", (req, res) => {
  const teaIndex = teaData.findIndex((t) => t.id === parseInt(req.params.id));
  if (teaIndex === -1) {
    return res.status(404).send("Tea not found");
  }
  teaData.splice(teaIndex, 1);
  res.status(204).send();
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
