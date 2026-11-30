const {faker} = require('@faker-js/faker');
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'orbit_app',
    password: 'Aftab_1234'
});

let getRandomUser = () => {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),
    ];
};

// Inserting new data
let q = "INSERT INTO `user` (id, username, email, password) VALUES ?";
let data = [];
for(let i=1; i<=100; i++){
    // console.log(getRandomUser());
    data.push(getRandomUser());
}
console.log(data);


try {
    connection.query(q, [data], (err,result) =>{
        if(err) throw err;
        console.log(result);
    });
} catch(err){
    console.log(err);
}

connection.end();

