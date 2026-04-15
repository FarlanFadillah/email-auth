import("../env.js");
import express from "express";
import morgan from "morgan";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

const server = app.listen(process.env.PORT, (err) => {
    if (err) console.log(err);
    else console.log(`Server running on http://localhost:${process.env.PORT}`);
});
