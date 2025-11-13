const express = require('express');
const mongoose = require('mongoose');
const ejs = require('ejs');
const path = require('path');
const Chat = require("./models/model.js")
const methodOverride = require('method-override');

const app = express();



app.set("view engine", 'ejs');
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));




const db = async () => {
    await mongoose.connect("mongodb://127.0.0.1:27017/chatapp");
};

db()
    .then(() => {
        console.log("db connected successfully");
    })
    .catch((err) => {
        console.log(err);
    });

// const Chat1 = new Chat({
//     from: "Me",
//     to: "You",
//     msg: "Testing style of chats again ",
//     Created_AT: new Date(),
// });

// Chat1.save().then((res) => {
//     // console.log(res);
// }).catch((err) => {
//     console.log(err);
// })

//indexx route 
app.get("/chats", async (req, res) => {
    let chats = await Chat.find({});

    res.render("index.ejs", { chats });
})


//New route
app.get("/chats/new", async (req, res) => {

    res.render("new.ejs");

})

//Create Route
app.post("/chats", async (req, res) => {
    let { from, to, msg } = req.body;

    let newChat = new Chat({
        from: from,
        msg: msg,
        to: to,
        Created_AT: new Date()
    });

    newChat.save().then((res) => {
        console.log("Chat Created and saved in Db");
    }).catch((err) => {
        console.log(err);
    })
    res.redirect("/chats");
})


//Edit
app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);

    res.render("edit.ejs", { chat });

})


//update
app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { msg } = req.body;

    await Chat.findByIdAndUpdate(id, { msg: msg }, { runValidators: true, new: true })

    res.redirect("/chats");

})


//Delete
app.delete("/chats/:id", async (req, res) => {
    let id = req.params.id;

    await Chat.findByIdAndDelete(id);

    res.redirect("/chats")
})


app.listen(8080, () => {
    console.log("listening to port 8080");
});