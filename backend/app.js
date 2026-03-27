const  express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const stuffRoutes = require('./routes/stuff');
const userRoutes = require('./routes/user');

mongoose.connect(
    'mongodb://idrissag97_db_user:1DQcw8HbrpVSWS5z@ac-zg5iupj-shard-00-00.t97xljh.mongodb.net:27017,ac-zg5iupj-shard-00-01.t97xljh.mongodb.net:27017,ac-zg5iupj-shard-00-02.t97xljh.mongodb.net:27017/test?ssl=true&replicaSet=atlas-tozmve-shard-0&authSource=admin&retryWrites=true&w=majority'
)
    .then(() => console.log('Connexion à MongoDB réussie !'))
    .catch(() => console.log('Connexion à MongoDB échouée !'));

const app = express();
app.use(express.json());

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
});

app.use(bodyParser.json());

app.use('/api/stuff', stuffRoutes);
app.use('/api/auth', userRoutes);

module.exports = app;