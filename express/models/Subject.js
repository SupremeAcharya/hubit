import mongoose, { Schema } from "mongoose";


const subjectSchema = new mongoose.Schema({
    subjectName: String,
    semester:[{ type: Schema.Types.ObjectId, ref: 'Semester' }],
    program:[{ type: Schema.Types.ObjectId, ref: 'Program' }],

});

export const Subject = mongoose.model("Subject", subjectSchema);