const {faker} = require('@faker-js/faker');
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'orbit_app',
    password: 'Aftab_1234'
});

// Inserting new data
let q = "INSERT INTO `user` (id, username, email, password) VALUES ?";
let users = [
    ["2","123_newUse5r","abc@gmail.comf","12354"],
    ["3","1233_newUser","abd@gmail.comv","15234"],
    ["4","1233_n3ewUser","abd@egmail.comc","1c5234"],
];

try {
    connection.query(q, [users], (err,result) =>{
        if(err) throw err;
        console.log(result);
    });
} catch(err){
    console.log(err);
}

connection.end();

let getRandomUser = () => {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password(),
    };
};
