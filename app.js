import mongoose from 'mongoose';//libreria para conectar con la base de datos
import express from 'express';//libreria para crear el servidor
import cors from 'cors';//libreria para permitir el acceso a la api desde otros dominios
import dotenv from 'dotenv';//libreria para cargar las variables de entorno desde el archivo .env
import { test } from "./backend/controllers/alumnos.controller.js";//importar el controlador para probar la conexion a la base de datos

//conexion a la base de datos
dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log('Todo jala chido en la base de datos'))
.catch((error) => console.error('No esta jalando esta madre'));

//Creacion de un servidor local
const app = express();
app.use(cors());

app.listen(4000, () => console.log('Esta jalando el servidor, no escucha borroso'));

test();//llamar el controlador para probar la conexion a la base de datos