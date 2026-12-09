const express=require("express");
const app=express();


app.use(express.json());
const linkRoutes=require("./routes/linkRoutes");
const redirectRoutes = require("./routes/redirectRoutes");

app.use("/api/links",linkRoutes);
app.use("/", redirectRoutes);

module.exports=app;