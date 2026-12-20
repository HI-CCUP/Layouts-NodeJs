const express = require("express");
const { findByEmail, createUser } = require("../models/userModel");

function showRegister(req, res) {
  res.render("register", { error: null });
}

async function register(req, res) {
  const name = (req.body.name).trim();
  const email = (req.body.email).trim().toLowerCase();
  const password = req.body.password ;

  const existing = await findByEmail(email);

  if (existing) {
    return res.render("register", { error: "Taki e-mail już istnieje." });
  }

  const user = await createUser({ name, email, password });
  req.session.user = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  };
  res.redirect("/visits/new");
}

function showLogin(req, res) {
  res.render("login", { error: null });
}

async function login(req, res) {
  const email = (req.body.email).trim().toLowerCase();
  const password = req.body.password;

  const user = await findByEmail(email);
  if (!user || user.password !== password) {
    return res.render("login", { error: "Nieprawidłowy e-mail lub hasło." });
  }

  req.session.user = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
  };
  res.redirect("/visits/new");
}

function logout(req, res) {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
}

module.exports = { showRegister, register, showLogin, login, logout };