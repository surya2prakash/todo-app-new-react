
const express = require("express");
const cookieParser = require("cookie-parser");

const cors = require("cors")


const app  = express();

app.use(express.json());

app.use(cookieParser());

 require("dotenv").config();

 app.use(cors({
    origin:"http://localhost:3000",
    methods:["GET","POST","DELETE"],
    allowedHeaders:["Content-Type","Authorization"],
    credentials:true,
   
   
 }))

 const PORT = process.env.PORT || 7000 




const router = require("./routes/route");
app.use("/api/v1",router);


const db = require("./Storage/storage");
  db();
  app.get("/",(req,res)=>{
    res.send(`<h2>Welcome to Dev</h2>`);
})

app.listen(PORT,()=>{
    console.log(`App is listen at ${PORT} `)
});

