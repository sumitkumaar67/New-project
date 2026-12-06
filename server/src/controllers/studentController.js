import mongoose from "mongoose";
import Mentor from "../models/mentorProfile.js";
import Connection from "../models/connectionRequest.js";
import studentProfile from "../models/studentProfile.js";

//For connnected mentors only
export const getMyConnectedMentors = async (req, res) => {
  const connections = await Connection.find({
    student: req.user._id,
    status: "accepted",
  })
    .populate("mentor", "name")
    .sort({ createdAt: -1 });

  const connectedMentors = [];

  for (const conn of connections) {
    if (!conn.mentor) continue;

    const profile = await Mentor.findOne({ user: conn.mentor._id });

    let whatsapp = null;
    if (profile && profile.whatsapp?.visibility === "connected") {
      whatsapp = profile.whatsapp.number;
    }

    let contactEmail = null;
    if (profile && profile.contactEmail?.visibility === "connected") {
      contactEmail = profile.contactEmail.email;
    }

    let instaHandle = null;
    if (profile && profile.instaHandle?.visibility === "connected") {
      instaHandle = profile.instaHandle.handle;
    }

    let linkedin = null;
    if (profile && profile.linkedin?.visibility === "connected") {
      linkedin = profile.linkedin.url;
    }

    connectedMentors.push({
      _id: conn.mentor._id,
      name: conn.mentor.name,
      exam: conn.mentor.exam,
      bio: profile ? profile.bio : "",
      achievement: profile ? profile.achievement : "",
      college: profile ? profile.college : "",
      photo: profile ? profile.photo : null,
      whatsapp,
      contactEmail,
      instaHandle,
      linkedin,
    });
  }

  return res.status(200).json({
    success: true,
    message: "Connected mentors fetched successfully",
    data: connectedMentors,
  });
};



// get student profile
export const getMyProfile = async (req, res) => {
  const Profile = await studentProfile.findOne({
    user: req.user._id,
  }).populate("user", "name email");

  if (!Profile) {
    return res.status(404).json({
      success: false,
      message: "Profile not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: Profile,
    message: "Profile fetched successfully",
  });
};

//Update option 
export const updateMyProfile = async (req, res) => {
  const {bio,college,whatsapp} = req.body;
  const existingProfile = await MentorProfile.findOne({
    user: req.user._id,
  });

  const updateData = {
    bio,
    college,
    subjects,
    achievement,
    whatsapp,
    contactEmail,
    instaHandle,
    linkedin,
  };

  if (req.file) {
    updateData.photo = {
      url: req.file.url,
      publicId: req.file.publicId,
      fileName: req.file.fileName,
    };
  }

  let mentorProfile;

  try {
    mentorProfile = await MentorProfile.findOneAndUpdate(
      {
        user: req.user._id,
      },
      {
        $set: updateData,

        $setOnInsert: {
          user: req.user._id,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );
  } catch (error) {
    if (req.file?.publicId) {
      await deleteCloudinaryImage(req.file.publicId);
    }

    throw error;
  }

  if (req.file && existingProfile?.photo?.publicId) {
    await deleteCloudinaryImage(existingProfile.photo.publicId);
  }

  return res.status(200).json({
    success: true,
    data: mentorProfile,
    message: "Mentor profile saved successfully",
  });
};

// Show all the mentors with whom you can connect
export const getMentorList = async (req, res) => {
  // Find mentors the student already sent a request to or connected with
  const existingConnections = await Connection.find({
    student: req.user._id,
  });

  const excludedMentorIds = [];
  for (const conn of existingConnections) {
    excludedMentorIds.push(conn.mentor);
  }

  const profiles = await Mentor.find({
    user: { $nin: excludedMentorIds },
  })
    .populate({
      path: "user",
      match: {
        isApproved: true,
        role: "mentor",
      },
      select: "name exam",
    })
    .select("bio college achievement photo user");

  const filteredProfiles = profiles.filter(
    (profile) => profile.user !== null
  );

  return res.status(200).json({
    success: true,
    data: filteredProfiles,
    message: "Available mentors fetched successfully",
  });
};
