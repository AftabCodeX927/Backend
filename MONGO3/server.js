const express = require("express")
const app = express();   
const port = 8000;
const path = require("path");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

app.set("views",path.join(__dirname, "views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname, "public")));

main().then((res)=>{
    console.log("connecton successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');  
}

// Index Route 
app.get("/chats", async (req, res)=>{
    let chats = await Chat.find();
    // console.log(chats[65]);
    res.render("index.ejs", {chats});
})

app.get("/",(req,res)=>{
    res.send("success");
});

app.listen(port,()=>{
    console.log(`server start on this http://localhost:8000/`);
});