const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");



const userErrorHandler = require("./middleware/error.middleware");
const loggerHandler = require("./middleware/logger.middleware");


const projectRoutes = require("./routes/project.routes");


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(loggerHandler);
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));


app.use(express.static(path.join(__dirname, "../public")));


app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"));


// Home route
app.get("/", (req, res) => {
    res.render("index", {
        title: "Emmanuel Oluwafemi | Backend Developer"
    }); 
})


app.use("/projects", projectRoutes);


// 404 error
app.use((req, res) => {
    res.status(404).send(`Page not found`)
});


app.use(userErrorHandler);

module.exports = app;