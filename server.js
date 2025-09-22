const express = require("express");

const dotenv = require("dotenv");
dotenv.config();
const morgan = require("morgan");

const connectToDB = require("./config/db");
connectToDB();

const authRoute = require("./routes/authRoutes");
const postRoute = require("./routes/postRoutes");
const commentRoute = require("./routes/commentRoutes");

const app = express();
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hi Madarchod");
});

app.use("/", authRoute);
app.use("/", postRoute);
app.use("/", commentRoute);

app.listen(process.env.PORT);
