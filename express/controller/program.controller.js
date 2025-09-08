
import { Program } from "../models/Program.js";


const getProgram = async(req , res, next) => {
    try{
        const response = await Program.find();
        res.status(200).json({program: response});
    } catch(err){
        console.log("error form the program controller: ", err);
          // res.status(500).json({ message: "Internal Server Error" });
    }
};

const getProgramById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Program.findById(id);
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(data);
  } catch (err) {
    res.json(err);
  }
};

const create =  async (req, res) => {
  try {
    const data = req.body;
    const save = await Program.create(data);
    res.json(save);
  } catch (err) {
    res.json(err);
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Program.findByIdAndDelete(id);
    if (!data) {
      return res.status(404).json({ message: "Program not found" });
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
    const data = await Program.findById(id);
    if (!data) {
      return res.status(404).json({ message: "User not found" });
    }
    data.programName = body.programName || data.programName;
    await data.save();
    return res.json({ message: "updated  successfully", data });
  } catch (err) {
    res.json(err);
  }
};


export { getProgram, getProgramById , create, remove, patch};