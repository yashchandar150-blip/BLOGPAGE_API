const express=require("express");
const app=express();
const path=require("path");
const port=8080;
const { v4: uuidv4 } = require("uuid"); 
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

app.use(express.urlencoded({extended: true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

app.listen(port,()=>{
    console.log(`request sent to port ${port}`);
})

let blogs=[
    {
        id:uuidv4(),
        username:"YASH CHANDAR",
        Followers : 482,
        Following : 120,
        content :"Hello I am YASH, this is my first blog, I am learning web development and I AM ENJOYIG it",
        date: "23/07/2025"
    },
    {
        id:uuidv4(),
        username:"Aditi CHANDAR",
        Followers:670,
        Following:321,
        content:"Heyy,I'm aditi I love cooking new dishes!!",
        date: "22/12/2024"
    }
    
]

app.get("/",(req,res)=>{
    console.log("reuqest is working ");
    res.send("Yes request is working ");
});

app.get("/blogs",(req,res)=>{
    res.render("index.ejs",{blogs});
})

app.get("/blogs/new",(req,res)=>{
    res.render("form.ejs");
})

app.post("/blogs",(req,res)=>{
    let{username,content,date}=req.body;
    let id=uuidv4();
    let Followers=Math.floor(Math.random()*200)+1;
    let Following=Math.floor(Math.random()*250)+1;
    blogs.push({id,username,Followers,Following,content,date});
    
    res.redirect("/blogs");
})

app.get("/blogs/:id",(req,res)=>{
    let {id}=req.params;
    let blog=blogs.find((b)=>id === b.id);
    if (!blog) {
        return res.send("Blog not found ❌");
    };
    res.render("show.ejs",{blog});
})

app.patch("/blogs/:id",(req,res)=>{
    let { id } = req.params;
    let blog=blogs.find( (b) => id === b.id);
    if(blog){
        blog.date=req.body.date;
        blog.content=req.body.content;
    }
    res.redirect("/blogs");
})

app.get("/blogs/:id/edit",(req,res)=>{
    let {id}=req.params;
    let blog=blogs.find((b)=>id===b.id);
    res.render("edit.ejs",{blog});
})

app.delete("/blogs/:id",(req,res)=>{
    let {id}=req.params;
    blogs=blogs.filter((b) => id!== b.id);
    
    res.redirect("/blogs");

})





