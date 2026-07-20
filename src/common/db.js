import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = "mongodb+srv://eva3_express:emSt83ZbGN1AqJJa@cluster-express.e66ar7u.mongodb.net/";

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

export default client;