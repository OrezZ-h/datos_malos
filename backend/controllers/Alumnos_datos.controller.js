import {Tabla} from "../models/Alumnos_datos.model.js";
Tabla.create (
    {
        alumno : "Ivan",
        matricula : "utm11111",
        grado : 5 ,
        materias : {
            matematicas : 8,
            español : 9,
            historia : 7,
            geografia : 8
        },
                califiaciones : 8,
        faltas_limite: 10,
        faltas : 11,
        
    },

    {
        alumno : "Ivan",
        matricula : "utm11111",
        grado : 5,
        materias : {
            matematicas : 8,
            español : 9,
            historia : 7,
            geografia : 8
        },
        califiaciones : 8,
        faltas_limite : 10,
        faltas : 11
    },

    {
        alumno : "Juan",
        matricula : "utm11112",
        grado : 5,
        materias : {
            matematicas : 9,
            español : 8,
            historia : 10,
            geografia : 9
        },
        califiaciones : 9,
        faltas_limite : 10,
        faltas : 2
    },

    {
        alumno : "Maria",
        matricula : "utm11113",
        grado : 5,
        materias : {
            matematicas : 10,
            español : 9,
            historia : 8,
            geografia : 10
        },
        califiaciones : 9.25,
        faltas_limite : 10,
        faltas : 1
    },

    {
        alumno : "Pedro",
        matricula : "utm11114",
        grado : 5,
        materias : {
            matematicas : 7,
            español : 8,
            historia : 6,
            geografia : 7
        },
        califiaciones : 7,
        faltas_limite : 10,
        faltas : 5
    },

    {
        alumno : "Ana",
        matricula : "utm11115",
        grado : 5,
        materias : {
            matematicas : 10,
            español : 10,
            historia : 9,
            geografia : 10
        },
        califiaciones : 9.75,
        faltas_limite : 10,
        faltas : 0
    },

    {
        alumno : "Luis",
        matricula : "utm11116",
        grado : 5,
        materias : {
            matematicas : 6,
            español : 7,
            historia : 8,
            geografia : 7
        },
        califiaciones : 7,
        faltas_limite : 10,
        faltas : 8
    },

    {
        alumno : "Sofia",
        matricula : "utm11117",
        grado : 5,
        materias : {
            matematicas : 9,
            español : 10,
            historia : 9,
            geografia : 8
        },
        califiaciones : 9,
        faltas_limite : 10,
        faltas : 3
    },

    {
        alumno : "Carlos",
        matricula : "utm11118",
        grado : 5,
        materias : {
            matematicas : 8,
            español : 7,
            historia : 8,
            geografia : 9
        },
        califiaciones : 8,
        faltas_limite : 10,
        faltas : 4
    },

    {
        alumno : "Fernanda",
        matricula : "utm11119",
        grado : 5,
        materias : {
            matematicas : 10,
            español : 9,
            historia : 10,
            geografia : 9
        },
        califiaciones : 9.5,
        faltas_limite : 10,
        faltas : 2
    },

    {
        alumno : "Diego",
        matricula : "utm11120",
        grado : 5,
        materias : {
            matematicas : 7,
            español : 6,
            historia : 8,
            geografia : 7
        },
    
        califiaciones : 7,
        faltas_limite : 10,
        faltas : 9
    }
)
export const test = () => console.log("conectando app")