// class-12 notes, class 14
const express = require("express");
const nunjucks = require("nunjucks");

const app = express();
app.use(express.static("public"));
nunjucks.configure("views", {
  autoescape: true,
  express: app,
});
app.set("view engine", "njk");

// the home page sends people to the start of the poem
// class-12 notes, "second parameter: callback" (redirect)
app.get("/", (request, response) => {
  response.redirect("/how-to-say-goodbye");
});

// S01
app.get("/how-to-say-goodbye", (request, response) => {
  response.render("start.njk");
});

// S02
app.get("/how-to-say-goodbye/to-her", (request, response) => {
  response.render("to-her.njk");
});
// this is for teling the server which page to show with each link.
// S09
app.get("/how-to-say-goodbye/without-saying-it", (request, response) => {
  response.render("without-saying-it.njk");
});

// S12
app.get("/how-to-say-goodbye/before-you-leave", (request, response) => {
  response.render("before-you-leave.njk");
});

// level 2
app.get("/how-to-say-goodbye/to-her/remember", (request, response) => {
  response.render("remember.njk");
});
app.get("/how-to-say-goodbye/to-her/try", (request, response) => {
  response.render("try.njk");
});
app.get("/how-to-say-goodbye/without-saying-it/leave", (request, response) => {
  response.render("leave.njk");
});
app.get("/how-to-say-goodbye/without-saying-it/say", (request, response) => {
  response.render("say.njk");
});
app.get("/how-to-say-goodbye/before-you-leave/look-at", (request, response) => {
  response.render("look-at.njk");
});
app.get("/how-to-say-goodbye/before-you-leave/tell-her", (request, response) => {
  response.render("tell-her.njk");
});

// level 3 and 4
app.get("/how-to-say-goodbye/to-her/remember/her-face", (request, response) => {
  response.render("remember-her-face.njk");
});
app.get("/how-to-say-goodbye/to-her/remember/her-eyes", (request, response) => {
  response.render("remember-her-eyes.njk");
});
app.get("/how-to-say-goodbye/to-her/try/to-forget", (request, response) => {
  response.render("to-forget.njk");
});
app.get("/how-to-say-goodbye/to-her/try/to-forget/her-face", (request, response) => {
  response.render("forget-her-face.njk");
});
app.get("/how-to-say-goodbye/before-you-leave/look-at/her-face", (request, response) => {
  response.render("look-her-face.njk");
});

// class-12 notes, step 5
app.listen(7001, () => {
  console.log("http://localhost:7001");
});