const { ObjectId } = require("mongodb");
const { connectDb, getDB } = require("../data/db");

async function getAllReservations() {
  const db = getDB() || (await connectDb());
  return db
    .collection("reservations")
    .find()
    .sort({ startAt: 1 })
    .toArray();
}

async function getReservationsByUser(userId) {
  const db = getDB() || (await connectDb());
  return db
    .collection("reservations")
    .find({ userId: String(userId) })
    .sort({ startAt: 1 })
    .toArray();
}

async function hasConflict({ resourceId, startAt, endAt }) {
  const db = getDB() || (await connectDb());
  const conflict = await db.collection("reservations").findOne({
    resourceId: String(resourceId),
    startAt: { $lt: endAt },
    endAt: { $gt: startAt },
  });
  return conflict !== null;
}

async function createReservation({ userId, resourceId, startAt, endAt, notes }) {
  const db = getDB() || (await connectDb());
  const resource = await db
    .collection("resources")
    .findOne({ _id: new ObjectId(resourceId) });

  const doc = {
    userId: String(userId),
    resourceId: String(resourceId),
    resourceName: resource ? resource.name : "Zasób",
    startAt,
    endAt,
    notes,
    createdAt: new Date(),
  };

  const result = await db.collection("reservations").insertOne(doc);
  return { _id: result.insertedId, ...doc };
}

async function deleteReservation(id, userId) {
  const db = getDB() || (await connectDb());
  await db.collection("reservations").deleteOne({
    _id: new ObjectId(id),
    userId: String(userId),
  });
}

module.exports = {
  getAllReservations,
  getReservationsByUser,
  hasConflict,
  createReservation,
  deleteReservation,
};