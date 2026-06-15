import {Schema,model} for "mongose";
const esqueleto_tabla = Shema 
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
    faltas: Nmber
});

export const Tabla = model("tabla_prediccion",esqueleto_tabla)