const { getDB } = require("../data/db");

async function getAllResources() {
  return getDB().collection("resources").find().sort({ name: 1 }).toArray();
}

module.exports = { getAllResources };