const express = require('express');
const app = express();
const port = 8000;

let conn=null;

app.use(cors()); 
app.use(express.json());

const initMySQL = async () => {
    try{
        conn=await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'root',
            database: 'webdb',
            port: 8821
    });
}catch (err) {
        console.error('Database connection failed:', err);
    }
};

app.get('/inventory',(req, res) =>{
    db.query('SELECT * FROM products',err,results) => {
        if (err) {
            return
            res.status(500).send(err);
        }
        res.json(return);
    }):

app.listen(port,() => {
    console.log(`Server is running on port ${port}`);
});