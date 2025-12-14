const express = require("express");
const app = express();
const port = 3000;
const methodOverride = require('method-override');
const {v4: uuidv4} = require('uuid');

app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.listen(port, () => {
    console.log("Listening to Port: 3000");
});

let posts = [
    {
        id: uuidv4(),
        username: "Lucky",
        content: "I love Chess."
    },
    {
        id: uuidv4(),
        username: "Sonu",
        content: "I love Writing."
    }
];

app.get("/posts", (req, res) => {
    res.render("posts.ejs", {posts});
});
app.get("/posts/new", (req,res) => {
    res.render("new.ejs");
})
app.get("/posts/:id", (req, res) => {
    let {id} = req.params;
    let post = posts.find((p) => id == p.id);
    res.render("show.ejs", {post});
})
app.get("/posts/:id/edit", (req, res) => {
    let {id} = req.params;
    let post = posts.find((p) => id == p.id);
    res.render("edit.ejs", {post});
})

app.post("/posts", (req, res) =>{
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect("http://localhost:3000/posts");
})

app.patch("/posts/:id", (req, res) => {
    let {id} = req.params;
    let contentNew = req.body.content;
    let post = posts.find((p) => id == p.id);
    post.content = contentNew;
    res.redirect("http://localhost:3000/posts");
})

app.delete("/posts/:id", (req, res) => {
    let {id} = req.params;
    posts = posts.filter((p) => id != p.id);
    res.redirect("http://localhost:3000/posts");
})











let q1 = `INSERT INTO users
            (userID, username, password)
            VALUES
            (?, ?, ?)
            `;
    try{
        connection.query(q1, [id, username, password], (err, result) =>{
            if(err) throw err;
            let q2= `INSERT INTO users
                    (userID, about)
                    VALUES
                    (?, ?) 
                    `;
            try{
                connection.query(q2, [id, new_about], (err, result) =>{
                    if(err) throw err;
                    res.redirect("http://localhost:3000/home");
                });
            } catch(err){
                console.log(err);
            }
            res.render("new.ejs", {yourData});
        });
    } catch(err){
        console.log(err);
    }