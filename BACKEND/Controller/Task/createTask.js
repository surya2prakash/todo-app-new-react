
exports.createTask = async(req,res)=>{
    try{
        const {todoTask,status} = req.body ;


        const id = req.payload.id;

        if(!todoTask)
        {
            return res.status(400).json({
                success:false,
                message:"Enter todo task."
            })
        };


        
        //task create kar do 

        const newtask = await todoTask.create({
             todoTask,
             status,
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