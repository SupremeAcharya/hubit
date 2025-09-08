import { Semester } from "../models/Semester.js";

const getSemester = async (req, res) => {
  try {
    const response = await Semester.find();
    res.json({ semester: response });
  } catch (err) {
    res.json(err);
  }
};

const getSemesterById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Semester.findById(id);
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
    const save = await Semester.create(data);
    res.json(save);
  } catch (err) {
    res.json(err);
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Semester.findByIdAndDelete(id);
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
    const data = await Semester.findById(id);
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    data.program = body.program || data.program;
    data.semester = body.semester || data.semester;
    await data.save();
    return res.json({ message: "updated  successfully", data });
  } catch (err) {
    res.json(err);
  }
};


export { getSemester, getSemesterById , create, remove, patch};