const express = require("express")
const app = express();   
const port = 8000;
const path = require("path");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

app.set("views",path.join(__dirname, "views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

main().then((res)=>{
    console.log("connecton successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');  
}

// destroy route 
app.delete("/chats/:id", async (req,res)=>{
    let {id} = req.params;
    let chatDeleted = await Chat.findByIdAndDelete(id);
    console.log(chatDeleted);
    res.redirect("/chats?deleted=true");
});

// create update route
app.put("/chats/:id", async (req, res)=>{
    let {id} = req.params;
    let {msg: newMsg} = req.body;    
    let updatesChat = await Chat.findByIdAndUpdate(
        id,
        {
            msg: newMsg,
            updated_at: new Date()
        },
        {runValidators: true , new: true},
    );
    console.log(updatesChat);
    res.redirect("/chats");
});

// create Edit route
app.get("/chats/:id/edit", async (req,res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});
})

// Create post 
app.post("/chats",(req,res)=>{
    let {from , msg , to} = req.body;
    let newChat = new Chat({
        from: from,
        msg: msg,
        to: to,
        created_at: new Date()
    });
    newChat.save().then((res)=>{
        console.log("chat was saved");
    }).catch((err)=>{
        console.log(err);
    })
    res.redirect("/chats");
});


// New Chat
app.get("/chats/new",(req,res)=>{
    // res.send("success new route");
    res.render("new.ejs");
});

// Index Route 
app.get("/chats", async (req, res)=>{
    let chats = await Chat.find();
    let {deleted} = req.query;
    res.render("index.ejs", {chats, deleted});
})

app.get("/",(req,res)=>{
    res.send("success");
});

app.listen(port,()=>{
    console.log(`server start on this http://localhost:8000/`);
});