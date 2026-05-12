const express = require("express");
const cors = require("cors");

require("dotenv").config({
  path: "./backend/.env"
});

const authRoutes =
  require("./routes/authRoutes");

const affirmationRoutes =
  require("./routes/affirmationRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/affirmations",
  affirmationRoutes
);

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});