const express = require("express");
const path = require("path");

const app = express();
//In real world, when we deploy it in someone else cloud comp., maybe there 8000 PORT is avail or not. 
//Therefore, we cant decide on which PORT it can run. Handled by env variables.
//But for now:
const PORT = 8000;

//configurations/ middlewares
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.listen(PORT, ()=> {
    console.log(`Server started at PORT: ${PORT}`)
});