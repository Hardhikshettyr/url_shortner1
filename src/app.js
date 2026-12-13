const express=require("express");
const logger = require("./middleware/logger");
const app=express();


app.use(express.json());
app.use(logger);

const linkRoutes=require("./routes/linkRoutes");
const redirectRoutes = require("./routes/redirectRoutes");

app.use("/api/links",linkRoutes);
app.use("/", redirectRoutes);

module.exports=app;