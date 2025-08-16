const Task = require("../../Model/todoList")

exports.singleTask = async(req,res)=>{
      try{
         const taskId = req.params.id;
          const id = req.payload.id;

          if(!taskId)
          {
            return res.status(400).json({
                success:false,
                message:"Task Id not found."
            })
          };

          const getTask = await Task.findOne({userId:id,_id:taskId});

          if(!getTask){
            return res.status(500).json({
                success:false,
                message:"Task Not Found"
            })
          };

          //yhan tak aaye matlab task mil gya hai

          return res.status(200).json({
            success:true,
            message:"Task Found",
            getTask
          })

      }catch(err){
        console.error("Problem while Fetching task",err.message);
        return res.status(500).json({
            success:false,
            message:"Problem while get singletask"
        })
      }
};



exports.getAllTask = async(req,res) =>{
    try{

        const id = req.payload.id;
       


        const tasks = await Task.find({userId:id});

        if(!tasks)
        {
            return res.status(500).json({
                success:false,
                message:"Task Not found."
            })
        }

        //yhan aaye matalb sare task mil gye honge to tum usko show kar do
      
        return res.status(200).json({
            success:true,
            message:"All Task ",
            newtask:tasks
        })

    }catch(err){
      console.error("Problem While fetching All Task",err.message);
      return res.status(500).json({
        success:false,
        message:"Problem while getAll task"
      })
    }
}