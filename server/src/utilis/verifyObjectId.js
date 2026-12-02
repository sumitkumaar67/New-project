export const validateMongooseId = (req,res,next)=>{
 if(!mongoose.isValidObjectId(req.params.id)){
    return res.status(400).json({
        success:false,
        message:"Not a valid mongoose id",
    })
 }
 next();
}