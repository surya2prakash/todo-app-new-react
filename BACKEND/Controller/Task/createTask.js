
const Task = require("../../Model/todoList")

exports.createTask = async(req,res)=>{
    try{
        const {todoTask,dueDate} = req.body ;


        const id = req.payload.id;

        if(!todoTask)
        {
            return res.status(400).json({
                success:false,
                message:"Enter todo task."
            })
        };


        
        //task create kar do 

        const newtask = await Task.create({
             todoTask,
             dueDate,
             userId:id
        })

           return res.status(200).json({
            success:true,
            message:"Task Created .",
            newtask
           })

    }catch(err){
         console.error(err.message);
         return res.status(500).json({
            success:false,
            message:"Problem while Creating the Task"
         })
    }
}