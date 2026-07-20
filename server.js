import express, { urlencoded } from 'express';
import cors from 'cors';
import client from './src/common/db.js';
import peliculaRoutes from './src/pelicula/routes.js';
import actorRoutes from './src/actor/routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cors());

app.use('/api', peliculaRoutes);
app.use('/api', actorRoutes);

app.get('/', (req, res) => {
    res.status(200).send('Bienvenido al cine Iplacex');
});

client.connect()
    .then(() => {
        console.log('Conexión a Atlas exitosa');
        app.listen(PORT, () => {
            console.log(`Servidor Express corriendo en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error crítico al conectar a Atlas:', error);
    });