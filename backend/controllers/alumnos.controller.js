import{Tabla} from "../models/alumnos.model.js";

Tabla.create({
    nombre: "Coffee",
    edad: 20,
    materia: "Todas"
});

export const test = () => { console.log("LLamar el controlador en app")}