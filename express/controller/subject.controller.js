import { Subject } from "../models/Subject.js";

const getSubject = async (req, res) => {
  try {
    const response = await Subject.find().populate("program").populate("semester");
    res.json({subject: response});
  } catch (err) {
    res.json(err);
  }
};

const getSubjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Subject.findById(id);
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

const create = async (req, res) => {
  try {
    const data = req.body;
    const save = await Subject.create(data);
    res.json(save);
  } catch (err) {
    res.json(err);
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Subject.findByIdAndDelete(id);
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json({ message: "deleted successfully", data });
  } catch (err) {
    res.json(err);
  }
};

const patch = async (req, res) => {
  try {
    const body = req.body;
    const { id } = req.params;
    const data = await Subject.findById(id);
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    data.subjectName = body.subjectName || data.subjectName;
    data.semester = body.semester || data.semester;
    data.program = body.program || data.program;
    await data.save();
    return res.json({ message: "updated  successfully", data });
  } catch (err) {
    res.json(err);
  }
};

export { getSubject, getSubjectById, create, remove, patch };
