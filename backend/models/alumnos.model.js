import{Schema, model} from "mongoose";

const Eskeleto_tabla = new Schema({
    nombre: String,
    edad: Number,
    materia: String
});

export const Tabla = new model("Tabla de alumnos reprobados", Eskeleto_tabla)