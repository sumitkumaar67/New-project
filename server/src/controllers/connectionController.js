import mongoose from "mongoose";
import Connection from "../models/connectionRequest.js";
import User from "../models/users.js";

export const sendConnectionRequest = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Not a valid id",
    });
  }

  const mentor = await User.findOne({
    _id: id,
    role: "mentor",
    isApproved: true,
  });

  if (!mentor) {
    return res.status(404).json({
      success: false,
      message: "Mentor not found",
    });
  }

  const existing = await Connection.findOne({
    student: req.user._id,
    mentor: id,
  });

  if (existing) {
    return res.status(409).json({
      success: false,
      message: "Connection request already exists",
    });
  }

  const { message = "" } = req.body || {};

  const connection = await Connection.create({
    student: req.user._id,
    mentor: id,
    message,
  });

  return res.status(201).json({
    success: true,
    message: "Connection request sent",
    data: connection,
  });
};

export const acceptsRequest = async(req,res)=>{
    let {id} = req.params;
    if(!mongoose.isValidObjectId(id)){
        return res.status(400).json({
            success:false,
            message:"No a valid id",
        })};
    let connection = await Connection.findByIdAndUpdate(id,{
        status:"accepted",
    });
    return res.status(200).json({
        success:true,
        message:"Request accepted",
        data: connection,
    });
}
    export const declineRequest = async(req,res)=>{
    let {id} = req.params;
    if(!mongoose.isValidObjectId(id)){
        return res.status(400).json({
            success:false,
            message:"No a valid id",
        })};
    let connection = await Connection.findByIdAndUpdate(id,{
        status:"declined",
    });
    return res.status(200).json({
        success:true,
        message:"Request declined",
        data: connection,
    });
};

// student request to show their connected mentors

//Mentor requests to show all the request came to them

//Mentor accepts or reject the connection 

//Student request to connect more mentors, show those mentor which are not connected to them like rejected not send

