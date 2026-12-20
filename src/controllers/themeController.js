function setTheme(req, res) {
  const theme = req.body.theme === "dark" ? "dark" : "light";
  res.cookie("theme", theme, {
    maxAge: 1000 * 60 * 60 * 24 * 30,
    httpOnly: true,
    sameSite: "lax",
  });
  res.redirect(req.get("Referrer") || "/visits/new");
}

module.exports = { setTheme };