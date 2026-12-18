const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const Blog = require("./models/blog");

const userRoute = require("./routes/user");
const blogRoute = require("./routes/blog");

const { checkForAuthenticationCookie } = require("./middlewares/auth");

const app = express();
//In real world, when we deploy it in someone else cloud comp., maybe there 8000 PORT is avail or not. 
//Therefore, we cant decide on which PORT it can run. Handled by env variables.
//But for now:
const PORT = 8000;

mongoose.connect("mongodb://localhost:27017/blogify").then(e => console.log("MongoDB connected"));

//configurations/ middlewares
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false}));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token")); //khudka middleware
app.use(express.static(path.resolve("./public"))); //public folder ko statically serve krdo (express by default ni krti)

app.get("/", async (req,res) => {
    const allBlogs = await Blog.find({});
    res.render("home", {
        user: req.user,
        blogs: allBlogs,
    });
});

app.use("/user", userRoute);
app.use("/blog", blogRoute);

app.listen(PORT, ()=> {
    console.log(`Server started at PORT: ${PORT}`)
});