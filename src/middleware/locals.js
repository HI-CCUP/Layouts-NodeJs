function attachLocals(req, res, next) {
  res.locals.session = req.session;
  res.locals.theme = req.cookies.theme === "dark" ? "dark" : "light";

  let draft = null;
  if (req.cookies.visitDraft) {
    try {
      draft = JSON.parse(req.cookies.visitDraft);
    } catch (_) {
      draft = null;
    }
  }
  res.locals.draft = draft;
  next();
}

module.exports = { attachLocals };