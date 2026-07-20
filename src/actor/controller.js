import { ObjectId } from 'mongodb';
import client from '../common/db.js';
import { Actor } from './actor.js';

const actorCollection = client.db('cine-db').collection('actores');
const peliculaCollection = client.db('cine-db').collection('peliculas');

async function handleInsertActorRequest(req, res) {
    let data = req.body;
    let nombrePelicula = data.nombrePelicula;

    await peliculaCollection.findOne({ nombre: nombrePelicula })
    .then(async (peliculaEncontrada) => {
        if (peliculaEncontrada === null) {
            return res.status(404).send({ error: "La película no existe en la colección" });
        }

        let actor = Actor ;
        actor.idPelicula = peliculaEncontrada._id.toString(); 
        actor.nombre = data.nombre;
        actor.edad = data.edad;
        actor.estaRetirado = data.estaRetirado;
        actor.premios = data.premios;

        await actorCollection.insertOne(actor)
        .then((d) => {
            if (d === null) return res.status(400).send(d);
            return res.status(201).send(d);
        })
        .catch((e) => res.status(500).send({ code: e }));
    })
    .catch((e) => res.status(500).send({ code: e }));
}

async function handleGetActoresRequest(req, res) {
    await actorCollection.find({}).toArray()
    .then((data) => res.status(200).send(data))
    .catch((e) => res.status(500).send({ code: e.code }));
}

async function handleGetActorByIdRequest(req, res) {
    let id = req.params.id;

    try {
        let oid = ObjectId.createFromHexString(id);
        await actorCollection.findOne({ _id: oid })
        .then((data) => {
            if (data === null) return res.status(404).send(data);
            return res.status(200).send(data);
        })
        .catch((e) => res.status(500).send({ code: e.code }));
    } catch (e) {
        return res.status(500).send('Id mal formado');
    }
}

async function handleGetActoresByPeliculaRequest(req, res) {
    let idPelicula = req.params.pelicula;

    await actorCollection.find({ idPelicula: idPelicula }).toArray()
    .then((data) => res.status(200).send(data))
    .catch((e) => res.status(500).send({ code: e.code }));
}

export default {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaRequest
};