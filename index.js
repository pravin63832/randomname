import express from "express";
import randomName from "random-name";


const app = express();
const port = 3000;


app.set("view engine", "ejs");
app.get("/",(req,res)=>{
    const name =randomName();
    res.render("index", {Name:name});
})
app.listen(port, ()=>{
    console.log(`app is listening from ${port}`);
})