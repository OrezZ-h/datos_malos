import {Schema,model} from "mongoose";
const esqueleto_tabla = new Schema 
({
    alumno: String,
    matricula: String,
    grado: Number,

    materias: {
        matematicas: Number,
        español: Number,
        historia: Number,
        geografia: Number
    },

    calificaciones: Number,
    faltas_limite: Number,
    faltas: Number
});

export const Tabla = new model("tabla_prediccion",esqueleto_tabla)