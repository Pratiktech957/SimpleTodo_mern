const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
const app = express();
const port = process.env.PORT || 5000;


app.use(cors());
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

const todoRoutes = require("./routes/todoRoutes");
app.use("/api/todos", todoRoutes);


app.listen(port, () => {
    console.log(`SERVER RUNNING ON ${port}`);

});

