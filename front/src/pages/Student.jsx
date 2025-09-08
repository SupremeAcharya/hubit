import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Student = () => {

    const { token } = useContext(AuthContext);
    const [students, setStudent] = useState([]);
    
    const handleEdit = (student) => {
        navigate(`/dashboard/program/${student._id}/edit?name=${name}`);
    };

    const handleDelete = async (id) => {
        try {
                    if (window.confirm("Are you sure you want to delete this program?")) {
            const response = await fetch(`http://localhost:3001/api/student/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();
            if (response.ok) {
                toast.success(data?.msg || "Student deleted successfully");
                setStudent(students.filter(student => student._id !== id));
            } else {
                toast.error(data.message || "Failed to delete student");  
            }
          }
        } catch (error) {
            console.error("Error deleting student:", error);
            toast.error("An error occurred while deleting the student");
        }
    };


    const fetchProgram = async () => {
        try {
            const response = await fetch( "http://localhost:3001/api/student",
                {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
          },
        }
                    );
                    const data = await response.json();
                    if (response.ok) {
                        setStudent(data?.student);
                    } else {
                      toast.success(data.message);
                    }
        } catch (error) {
            console.error("Error fetching program:", error);
        }
    };
    // const sem = students[0].semester
    // console.log(sem)


    useEffect(() => {
        fetchProgram();
    }, []);


  return (
    // <div>
    //     <table>
    //         <thead className="flex gap-25 px-3">
    //             <tr>
    //                 <th>programid</th>
    //             </tr>
    //             <tr>
    //                 <th>programname</th>
    //             </tr>
    //         </thead>
    //         <tbody>
    //             {programs.map((program) => (
    //                 <tr key={program._id} className="flex gap-5 px-3">
    //                     <td>{program._id}</td>
    //                     <td>{program.programName}</td>
    //                 </tr>
    //             ))}
    //         </tbody>
    //     </table>
    // </div>
    <div className="p-6">
  <div className="overflow-x-auto shadow-lg rounded-2xl">
    <table className="min-w-full text-sm text-left text-gray-700">
      <thead>
        <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-base">
          <th className="px-6 py-3 rounded-tl-2xl">Student ID</th>
          <th className="px-6 py-3">First Name</th>
          <th className="px-6 py-3">Last Name</th>
          <th className="px-6 py-3">Email</th>
          <th className="px-6 py-3">Gender</th>
          <th className="px-6 py-3">Program</th>
          <th className="px-6 py-3">Semester</th>
          <th className="px-6 py-3 rounded-tr-2xl">Edit Student</th>
        </tr>
      </thead>
      <tbody>
        {students.length > 0 ? (
          students.map((student, idx) => (
            <tr
              key={student._id}
              className={`transition-colors ${
                idx % 2 === 0
                  ? "bg-indigo-100"
                  : "bg-indigo-200"
              }`}
            >
              <td className="px-6 py-4 font-mono text-gray-800">{student._id}</td>
              <td className="px-6 py-4 capitalize">{student.firstName}</td>
              <td className="px-6 py-4 capitalize">{student.lastName}</td>
              <td className="px-6 py-4">{student.email}</td>
              <td className="px-6 py-4">{student.gender}</td>

              {student.program.map((prog) => (
                <td className="px-6 py-4 font-medium" key={prog._id}>
                  {prog.programName}
                </td>
              ))}

              {student.semester.map((sem) => (
                <td className="px-6 py-4 font-medium" key={sem._id}>
                  {sem.semester}
                </td>
              ))}
              <td className="px-6 py-4 flex gap-2">
                <button onClick={()=>handleEdit(student)} className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                  edit
                </button>
                <button onClick={ ()=> handleDelete(student._id)} className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                  delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan="7"
              className="px-6 py-4 text-center text-gray-500 italic"
            >
              No student found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>


  )
}

export default Student;