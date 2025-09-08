import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider, { AuthContext } from './context/AuthContext.jsx'
import Dashboard from "./pages/Dashboard";
import Logout from "./pages/Logout";
import Program from "./pages/Program.jsx";
import Login from "./pages/login.jsx";
import Subject from "./pages/Subject.jsx";
import Semester from "./pages/Semester.jsx";
import Student from "./pages/Student.jsx";
import EditProgram from "./pages/EditProgram.jsx";
import EditSemester from "./pages/EditSemester.jsx";
import EditSubject from "./pages/EditSubject.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="program" element={<Program/>} />
          <Route path="program/:id/edit" element={<EditProgram />} />
          <Route path="subject" element={<Subject/>} />
          <Route path="subject/:id/edit" element={<EditSubject/>} />
          <Route path="semester" element={<Semester/>} />
          <Route path="semester/:id/edit" element={<EditSemester/>} />
          <Route path="student" element={<Student/>} />
        </Route>
        <Route path="/" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
