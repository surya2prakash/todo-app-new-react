


const Task = require("../../Model/todoList");


exports.deleteTask= async(req,res)=>{
    try{

        const taskId = req.params.id;

        const userId = req.payload.id;

         //task ko check kro ager task user ka hai to delete kro
       const checkTask = await Task.findOneAndDelete({_id:taskId,userId});
       
       if(!checkTask)
       {
        return res.status(400).json({
            success:false,
            message:"Task not found"
        })
       };

       return res.status(200).json({
        success:true,
        message:"Task Deleted Successfully."
       })
      

    }catch(err){
        console.error(err.message);
        return res.status(500).json({
            success:false,
            message:"Problem while deleting the task."
        })

    }
}