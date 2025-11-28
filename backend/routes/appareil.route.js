const express = require("express");
const route = express.Router();

const appareilList = [
  { name: "Machine à laver", status: "Eteint" },
  { name: "Tv", status: "Allumé" },
  { name: "Climatiseur", status: "Eteint" },
  { name: "PC", status: "Allumé" },
  { name: "Aspirateur", status: "Eteint" },
];

// GET all appareils
route.get("/", (req, res) => {
  res.status(200).json(appareilList);
});

// GET appareil by ID
route.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < appareilList.length) {
    res.status(200).json(appareilList[id]);
  } else {
    res.status(404).json({ error: "Appareil not found" });
  }
});

// POST new appareil
route.post("/", (req, res) => {
  appareilList.push(req.body);
  res.status(201).json({ message: "Appareil enregistré !" });
});

// PUT update appareil
route.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < appareilList.length) {
    appareilList[id] = req.body;
    res.status(200).json({ message: "Appareil modifié !" });
  } else {
    res.status(404).json({ error: "Appareil not found" });
  }
});

// DELETE appareil
route.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < appareilList.length) {
    appareilList.splice(id, 1);
    res.status(200).json({ message: "Appareil supprimé !" });
  } else {
    res.status(404).json({ error: "Appareil not found" });
  }
});

module.exports = route;
