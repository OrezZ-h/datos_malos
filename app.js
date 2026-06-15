import mongoose from "mongoose";
import express from "expres";
import cors from "cors";
import dotenv from "dotenv";
import test from "./backend/models/Alumnos_datos.models.js"

app.config();
mongoose.connect(process.env.url)
.then(() => console.log("conectado a la base de datos"))
.catch((error) => console.log("error"))
const dotenv = express();

app.use(cors());
app.listen(4000) => console.log("servidor corriendo en el puerto"))
test();
