const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 300;

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

app.set("view engine","ejs");

let posts = [];

app.get("/",(req,res)=>{
    res.render("index.ejs",{posts});
});

//create
app.post("/create",(req,res)=>{
    const newPost = {
        id: Date.now(),
        title: req.body.title,
        content: req.body.content,
    };
    posts.push(newPost);
    res.redirect("/");
});


//edit
app.get("/edit/:id",(req,res)=>{
    
    const postId = parseInt(req.params.id);

    const post = posts.find((p)=>p.id===postId);

    if(!post){
        return res.send("Post not found");
    }
    res.render("edit",{post});
});

//update
app.post("/update/:id",(req,res)=>{

    const postId = parseInt(req.params.id);

    const post = posts.find((p)=>p.id===postId);
    if(!post){
        return res.send("Post not found");
    }
    post.title = req.body.title;
    post.content = req.body.content;

    res.redirect("/");

});

//delete
app.post("/delete/:id",(req,res)=>{
    const postId = parseInt(req.params.id);

    posts = posts.filter((p)=>p.id!==postId);
    res.redirect("/");
});

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});
