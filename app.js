const express = require("express");

const app = express();

app.use(express.json());

const mongoose = require("mongoose");

const url = "mongodb+srv://AliMohammed:MongoDB55@cluster0.0hj7tyv.mongodb.net/MyDB?appName=Cluster0";

mongoose.connect(url)
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.log(err);
});


const user = require("./Models/models.shema.js");

app.get("/api/users", async (req, res) =>{
    const users = await user.find();
    res.json(users);
})

// app.get("/api/users/:userId", (req, res) =>{
//     const userId = Number(req.params.userId);
//     res.json(users.find(u => u.id === userId));
// })

// app.post("/api/users", (req, res) =>{
    
//     const course = req.body;
//     console.log(req.body);
//     users.push({course});
//     res.status(201).json(course);
// })


app.listen(4000, () =>{
    console.log("Iam listning to port 4000");
})