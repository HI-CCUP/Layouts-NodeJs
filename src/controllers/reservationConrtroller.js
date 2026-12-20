const { getAllResources } = require("../models/resourceModel");
const {
  getAllReservations,
  getReservationsByUser,
  hasConflict,
  createReservation,
  deleteReservation,
} = require("../models/reservationModel");

async function showNewVisit(req, res) {
  const resources = await getAllResources();
  const allReservations = await getAllReservations();
  const reservations = req.session.user
    ? await getReservationsByUser(req.session.user.id)
    : [];

  res.render("visitForm", {
    resources,
    allReservations,
    reservations,
    error: null,
    savedDraft: req.query.draft === "1",
  });
}

function saveDraft(req, res) {
  const draft = {
    resourceId: req.body.resourceId || "",
    startAt: req.body.startAt || "",
    endAt: req.body.endAt || "",
    notes: (req.body.notes || "").slice(0, 200),
  };

  res.cookie("visitDraft", JSON.stringify(draft), {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly: true,
  });
  res.redirect("/visits/new?draft=1");
}

async function createVisit(req, res) {
  if (!req.session.user) {
    return res.redirect("/auth/login");
  }

  const { resourceId, startAt, endAt, notes } = req.body;
  const startDate = new Date(startAt);
  const endDate = new Date(endAt);

  if (
    !resourceId ||
    !startAt ||
    !endAt ||
    isNaN(startDate.getTime()) ||
    isNaN(endDate.getTime()) ||
    endDate <= startDate
  ) {
    const resources = await getAllResources();
    const allReservations = await getAllReservations();
    const reservations = await getReservationsByUser(req.session.user.id);
    return res.render("visitForm", {
      resources,
      allReservations,
      reservations,
      error: "Podaj poprawny przedział czasu (koniec musi być później niż początek).",
      savedDraft: false,
    });
  }

  const conflict = await hasConflict({
    resourceId,
    startAt: startDate,
    endAt: endDate,
  });

  if (conflict) {
    const resources = await getAllResources();
    const allReservations = await getAllReservations();
    const reservations = await getReservationsByUser(req.session.user.id);
    return res.render("visitForm", {
      resources,
      allReservations,
      reservations,
      error: "Ten zasób jest już zarezerwowany w wybranym lub nakładającym się terminie.",
      savedDraft: false,
    });
  }

  await createReservation({
    userId: req.session.user.id,
    resourceId,
    startAt: startDate,
    endAt: endDate,
    notes: (notes || "").slice(0, 200),
  });

  res.clearCookie("visitDraft");
  res.redirect("/visits/new");
}

async function removeVisit(req, res) {
  if (!req.session.user) {
    return res.redirect("/auth/login");
  }

  await deleteReservation(req.params.id, req.session.user.id);
  res.redirect("/visits/new");
}

module.exports = { showNewVisit, saveDraft, createVisit, removeVisit };