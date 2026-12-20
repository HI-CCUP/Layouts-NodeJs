const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const layouts = require("express-ejs-layouts");
const path = require("path");
const { connectDb } = require("./data/db");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(layouts);
app.set("layout", "layouts/main");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "views")));
app.use(cookieParser());

app.use(
  session({
    secret: "dev_secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 },
  })
);

app.use((req, res, next) => {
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
});

app.get("/", (req, res) => {
  res.redirect("/visits/new");
});

app.use("/auth", require("./routes/authRoutes.js"));
app.use("/theme", require("./routes/themeRoutes.js"));
app.use("/visits", require("./routes/visitRoutes.js"));

const PORT = 3000;

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("DB connection failed: ", err);
    process.exit(1);
  });