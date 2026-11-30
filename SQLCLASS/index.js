const {faker} = require('@faker-js/faker');
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'orbit_app',
    password: 'Aftab_1234'
});

let q = "SHOW TABLES";

try {
    connection.query(q, (err,result) =>{
        if(err) throw err;
        console.log(result);
        console.log(result.length);
        console.log(result[0]);
    })
} catch(err){
    console.log(err);
}

connection.end();

let getRandomUser = () => {
    return {
        userId: faker.string.uuid(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password(),
    };
};
