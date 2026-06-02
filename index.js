require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const app = express();
const cors = require("cors");

app.use(
    cors({
        origin: "*",
        credentials: true,
        optionsSuccessStatus: 200,
    }),
);

app.use(express.json());

mongoose.connect(process.env.MONGODB_STRING);
mongoose.connection.on(
    "error",
    console.error.bind(console, "connection error:"),
);
mongoose.connection.once("open", () => {
    console.log("Connected to MongoDB");
});

//Routes Middleware
const blogRoutes = require("./routes/blog");
const userRoutes = require("./routes/user");

app.use("/posts", blogRoutes);
app.use("/users", userRoutes);

if(require.main === module){
	app.listen(process.env.PORT || 4000, () => {
	    console.log(`API is now online on port ${ process.env.PORT || 4000 }`)
	});
}

module.exports = {app, mongoose};
