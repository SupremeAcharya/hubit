import { Student } from "../models/Student.js";
import { User } from "../models/User.js";
import bcrypt from "bcrypt";
import { Semester } from "../models/Semester.js";
import { Program } from "../models/Program.js";

const getStudent = async (req, res) => {
  try {
    const response = await Student.find()
      // .select("-password") // exclude password
      .populate("program")
      .populate("semester");
    res.json({ student: response });
  } catch (err) {
    res.json(err);
  }
};

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Student.findById(id)
      .populate("program")
      .populate("semester");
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
    if (req.file) {
      req.body.image = req.file.filename; // or req.file.path
    }
    const data = req.body;

    console.log(data);
    //added line
    
    const newUser = new User();
    newUser.firstName = data.firstName;
    newUser.lastName = data.lastName;
    newUser.email = data.email;
    newUser.password = data.password;
    newUser.gender = data.gender;
    
    console.log(newUser);
    
    const saveUser = await User.create(newUser);
    
    if (!saveUser) {
      return res.status(400).json({ message: "Failed to create student" });
    }
    
    const sem = await Semester.findOne({ semester: data.semester });
    const prog = await Program.findOne({ programName: data.program });

    const newStudent = new Student();
    newStudent.user = saveUser._id;
    newStudent.firstName = data.firstName;
    newStudent.lastName = data.lastName;
    newStudent.email = data.email;
    //edited line
    newStudent.program = prog._id;
    newStudent.semester = sem._id;
    newStudent.image = data.image; // or req.file.path
    newStudent.gender = data.gender;

    const saveStudent = await Student.create(newStudent);

    return res.json({ message: "Student created successfully", saveStudent });
  } catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Student.findByIdAndDelete(id);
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
    const { file } = req;
    body.image = file;
    const { id } = req.params;
    const data = await Student.findById(id);
    const sem = await Semester.findOne({ semester: data.semester });
    const prog = await Program.findOne({ programName: data.program });
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    data.firstName = body.firstName || data.firstName;
    data.lastName = body.lastName || data.lastName;
    data.gender = body.gender || data.gender;
    data.program = body.program || prog._id;
    data.semester = body.semester || sem._id ;
    data.email = body.email || data.email;
    data.pawssord = body.password || data.password;
    data.image = body.image || data.image;
    await data.save();
    return res.json({ message: "updated  successfully", data });
  } catch (err) {
    res.json(err);
  }
};

export { getStudent, getStudentById, create, remove, patch };
