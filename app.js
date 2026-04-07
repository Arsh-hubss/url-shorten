const express = require("express");
const mongoose = require("mongoose");
const urlRoutes = require("./routes/urlRoutes");
require('dotenv').config();

const app = express();

app.use(express.json());
app.use("/", urlRoutes);

mongoose.connect(process.env.MongoDB)
.then(()=> console.log("Database is connected"))
.catch((error)=> console.log(error));

app.listen(process.env.PORT,()=>{
    console.log(`server is running at post ${process.env.PORT}`);
});
