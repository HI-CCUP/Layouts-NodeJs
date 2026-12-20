const {MongoClient} = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);
let db;

async function seedResources(database) {
  const resources = database.collection("resources");
  const count = await resources.countDocuments();

  if (count === 0) {
    await resources.insertMany([
      { name: "Toyota Yaris #1", type: "Auto" },
      { name: "Stolik 4-osobowy #2", type: "Stolik" },
      { name: "Jan Kowalski", type: "Specjalista" },
      { name: "Projektor 4K", type: "Sprzęt" },
    ]);
  }
}

async function connectDb(){
    if(db) return db;
    await client.connect();
    db = client.db('rezerwacje_db');
    await seedResources(db);
    return db;
}

function getDB(){
    return db;
}

module.exports = {connectDb, getDB}