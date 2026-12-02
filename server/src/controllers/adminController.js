import Chapter from "../models/chapter.js";
import Resource from "../models/resource.js";
import Exam from "../models/Exam.js"
import Subject from "../models/subject.js"
import mongoose from "mongoose";

export const addExam = async (req, res) => {
  const { name, description, order } = req.body;

  const examExists = await Exam.exists({ name });

  if (examExists) {
    return res.status(409).json({
      success: false,
      message: "Exam already exists",
    });
  }

  const exam = await Exam.create({
    name,
    description,
    order,
  });

  return res.status(201).json({
    success: true,
    data: exam,
    message: "New exam added",
  });
};

export const updateExam = async (req, res) => {
  const { id } = req.params;
  const { name, description, order } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid exam id",
    });
  }

  const nameConflict = await Exam.exists({
    name,
    _id: { $ne: id },
  });

  if (nameConflict) {
    return res.status(409).json({
      success: false,
      message: "Another exam already uses this name",
    });
  }

  const updatedExam = await Exam.findByIdAndUpdate(
    id,
    {
      $set: {
        name,
        description,
        order,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedExam) {
    return res.status(404).json({
      success: false,
      message: "Exam not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: updatedExam,
    message: "Exam updated successfully",
  });
};

export const deleteExam = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid exam id",
    });
  }

  const exam = await Exam.findById(id);

  if (!exam) {
    return res.status(404).json({
      success: false,
      message: "Exam not found",
    });
  }

  const subjectExists = await Subject.exists({ exam: id });

  if (subjectExists) {
    return res.status(409).json({
      success: false,
      message: "Cannot delete an exam that still has subjects",
    });
  }

  await Exam.findByIdAndDelete(id);

  return res.status(200).json({
    success: true,
    message: "Exam deleted successfully",
  });
};

export const addSubject = async (req, res) => {
  const { name, exam, order } = req.body;

  if (!mongoose.isValidObjectId(exam)) {
    return res.status(400).json({
      success: false,
      message: "Invalid exam id",
    });
  }

  const examExists = await Exam.exists({ _id: exam });

  if (!examExists) {
    return res.status(404).json({
      success: false,
      message: "Exam not found",
    });
  }

  const subjectExists = await Subject.exists({ name, exam });

  if (subjectExists) {
    return res.status(409).json({
      success: false,
      message: "This subject already exists for the exam",
    });
  }

  const subject = await Subject.create({
    name,
    exam,
    order,
  });

  return res.status(201).json({
    success: true,
    data: subject,
    message: "New subject added",
  });
};

export const updateSubject = async (req, res) => {
  const { id } = req.params;
  const { name, exam, order } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid subject id",
    });
  }

  if (!mongoose.isValidObjectId(exam)) {
    return res.status(400).json({
      success: false,
      message: "Invalid exam id",
    });
  }

  const examExists = await Exam.exists({ _id: exam });

  if (!examExists) {
    return res.status(404).json({
      success: false,
      message: "Exam not found",
    });
  }

  const subjectConflict = await Subject.exists({
    name,
    exam,
    _id: { $ne: id },
  });

  if (subjectConflict) {
    return res.status(409).json({
      success: false,
      message: "This subject already exists for the exam",
    });
  }

  const updatedSubject = await Subject.findByIdAndUpdate(
    id,
    {
      $set: {
        name,
        exam,
        order,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedSubject) {
    return res.status(404).json({
      success: false,
      message: "Subject not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: updatedSubject,
    message: "Subject updated successfully",
  });
};

export const deleteSubject = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid subject id",
    });
  }

  const subject = await Subject.findById(id);

  if (!subject) {
    return res.status(404).json({
      success: false,
      message: "Subject not found",
    });
  }

  const chapterExists = await Chapter.exists({ subject: id });

  if (chapterExists) {
    return res.status(409).json({
      success: false,
      message: "Cannot delete a subject that still has chapters",
    });
  }

  await Subject.findByIdAndDelete(id);

  return res.status(200).json({
    success: true,
    message: "Subject deleted successfully",
  });
};
export const addChapter = async (req, res) => {
  const { title, subject, order } = req.body;

  if (!mongoose.isValidObjectId(subject)) {
    return res.status(400).json({
      success: false,
      message: "Invalid subject id",
    });
  }

  const subjectExists = await Subject.exists({ _id: subject });

  if (!subjectExists) {
    return res.status(404).json({
      success: false,
      message: "Subject not found",
    });
  }

  const chapterExists = await Chapter.exists({ title, subject });

  if (chapterExists) {
    return res.status(409).json({
      success: false,
      message: "A chapter with this title already exists in this subject",
    });
  }

  const chapter = await Chapter.create({
    title,
    subject,
    order,
  });

  return res.status(201).json({
    success: true,
    data: chapter,
    message: "Chapter created successfully",
  });
};


export const updateChapter = async (req, res) => {
  const { id } = req.params;
  const { title, subject, order } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid chapter id",
    });
  }

  if (!mongoose.isValidObjectId(subject)) {
    return res.status(400).json({
      success: false,
      message: "Invalid subject id",
    });
  }

  const subjectExists = await Subject.exists({ _id: subject });

  if (!subjectExists) {
    return res.status(404).json({
      success: false,
      message: "Subject not found",
    });
  }

  const updatedChapter = await Chapter.findByIdAndUpdate(
    id,
    {
      $set: {
        title,
        subject,
        order,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedChapter) {
    return res.status(404).json({
      success: false,
      message: "Chapter not found",
    });
  }

  return res.status(200).json({
    success: true,
    data: updatedChapter,
    message: "Chapter updated successfully",
  });
};


export const deleteChapter = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid chapter id",
    });
  }

  const chapter = await Chapter.findById(id);

  if (!chapter) {
    return res.status(404).json({
      success: false,
      message: "Chapter not found",
    });
  }

  const resourceExists = await Resource.exists({ chapter: id });

  if (resourceExists) {
    return res.status(409).json({
      success: false,
      message: "Cannot delete a chapter that still has resources",
    });
  }

  await Chapter.findByIdAndDelete(id);

  return res.status(200).json({
    success: true,
    message: "Chapter deleted successfully",
  });
};
const isValidResourceUrl = (type, url) => {
  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.protocol !== "https:") {
      return false;
    }

    if (type === "lecture") {
      const youtubeHosts = [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtu.be",
      ];

      return youtubeHosts.includes(parsedUrl.hostname.toLowerCase());
    }

    return type === "note" || type === "exercise";
  } catch {
    return false;
  }
};

export const addResource = async (req, res) => {
  const { id } = req.params;
  const { title, type, url, source, order } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid chapter id",
    });
  }

  const chapterExists = await Chapter.exists({ _id: id });

  if (!chapterExists) {
    return res.status(404).json({
      success: false,
      message: "Chapter not found",
    });
  }

  const allowedTypes = ["lecture", "note", "exercise"];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Resource type must be lecture, note, or exercise",
    });
  }

  if (!isValidResourceUrl(type, url)) {
    return res.status(400).json({
      success: false,
      message:
        "Lecture URLs must be HTTPS YouTube links; note and exercise URLs must use HTTPS",
    });
  }

  const resource = await Resource.create({
    chapter: id,
    type,
    title,
    url,
    source,
    order,
    addedBy: req.user._id,
  });

  return res.status(201).json({
    success: true,
    data: resource,
    message: "New resource added",
  });
};

export const updateResource = async (req, res) => {
  const { id } = req.params;
  const { title, type, url, source, order } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid resource id",
    });
  }

  const resource = await Resource.findById(id);

  if (!resource) {
    return res.status(404).json({
      success: false,
      message: "Resource not found",
    });
  }

  const isAdmin = req.user.role === "admin";

  const isOwnerMentor =
    req.user.role === "mentor" &&
    resource.addedBy.equals(req.user._id);

  if (!isAdmin && !isOwnerMentor) {
    return res.status(403).json({
      success: false,
      message: "You are not allowed to edit this resource",
    });
  }

  const allowedTypes = ["lecture", "note", "exercise"];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Resource type must be lecture, note, or exercise",
    });
  }

  if (!isValidResourceUrl(type, url)) {
    return res.status(400).json({
      success: false,
      message:
        "Lecture URLs must be HTTPS YouTube links; note and exercise URLs must use HTTPS",
    });
  }

  const updatedResource = await Resource.findByIdAndUpdate(
    id,
    {
      $set: {
        title,
        type,
        url,
        source,
        order,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  return res.status(200).json({
    success: true,
    data: updatedResource,
    message: "Resource updated successfully",
  });
};



export const deleteResource = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid resource id",
    });
  }

  const resource = await Resource.findById(id);

  if (!resource) {
    return res.status(404).json({
      success: false,
      message: "Resource not found",
    });
  }

  const isAdmin = req.user.role === "admin";

  const isOwnerMentor =
    req.user.role === "mentor" &&
    resource.addedBy.equals(req.user._id);

  if (!isAdmin && !isOwnerMentor) {
    return res.status(403).json({
      success: false,
      message: "You are not allowed to delete this resource",
    });
  }

  await Resource.findByIdAndDelete(id);

  return res.status(200).json({
    success: true,
    message: "Resource deleted successfully",
  });
};