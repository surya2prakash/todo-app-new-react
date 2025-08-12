
const express = require("express");

const route = express.Router();


const {signUp} = require("../Controller/signUp");
const {userLogin} = require("../Controller/logIn");
const {auth} = require("../Middleware/Auth");
const{createTask} = require("../Controller/Task/createTask");
const {singleTask,getAllTask} = require("../Controller/Task/readTask");
const {deleteTask} = require("../Controller/Task/deleteTask");

route.post("/sign",signUp);
route.post("/login",userLogin);
route.post("/createtask",auth,createTask);
route.get("/singleTask/id",auth,singleTask);
route.get("/allTask",auth,getAllTask);
route.delete("/delete/id",auth,deleteTask);

module.exports= route;