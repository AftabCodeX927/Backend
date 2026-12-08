const mongoose = require("mongoose");

main().then((res) => {
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
 await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});
const User = mongoose.model("User",userSchema);

User.updateOne({name:"bob"},{age:32}).then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});

// User.find({})
// .then((res) => {
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })

// const user1 = new User({
//     name: "adam",
//     email: "adam@yahoo.in",
//     age: 48,
// });

// const user2 = new User({
//     name: "eve",
//     email: "eve@yahoo.in",
//     age: 44,
// });

// user1.save();
// user2.save().then((res)=>{
//     console.log(res)
// }).catch(err => {
//     console.log(err);
// });

// // insert many 
// User.insertMany([
//     {name:"bob",age:32,email:"bob@yahoo.in"},
//     {name:"cassey",age:32,email:"cassey@yahoo.in"},
//     {name:"jason",age:32,email:"jason@yahoo.in"},
// ]).then((res)=>{
//     console.log(res)
// }).catch(err => {console.log(err)})

