const { connectDb, getDB } = require('../data/db');

async function findByEmail(email) {
    const db = await connectDb();
    return db.collection('users').findOne({ email });
}

async function createUser({ name, email, password }) {
  const doc = { name, email, password, createdAt: new Date() };
  const result = await getDB().collection("users").insertOne(doc);
  return { _id: result.insertedId, ...doc };
}

module.exports = {findByEmail, createUser};