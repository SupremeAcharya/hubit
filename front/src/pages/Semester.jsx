import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Semester = () => {

    const { token, navigate } = useContext(AuthContext);
    const [semesters, setSemester] = useState([]);

    const handleEdit = (id, name) => {
        navigate(`/dashboard/semester/${id}/edit?name=${name}`);
    };

    const handleDelete = async (id) => {
        try {
                    if (window.confirm("Are you sure you want to delete this program?")) {
            const response = await fetch(`http://localhost:3001/api/semester/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();
            if (response.ok) {
                toast.success(data?.msg || "semester deleted successfully");
                setSemester(semesters.filter(semester => semester._id !== id));
            } else {
                toast.error(data.message || "Failed to delete semester");  
            }
          }
        } catch (error) {
            console.error("Error deleting semester:", error);
            toast.error("An error occurred while deleting the semester");
        }
    };

    const fetchProgram = async () => {
        try {
            const response = await fetch( "http://localhost:3001/api/semester",
                {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
          },
        }
                    );
                    const data = await response.json();
                    if (response.ok) {
                    //   toast.success(data?.msg || "");
                        setSemester(data?.semester);
                    } else {
                      toast.success(data.message);
                    }
        } catch (error) {
            console.error("Error fetching semester:", error);
        }
    };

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
        <tr className="bg-gradient-to-r from-green-600 to-emerald-600 text-white text-base">
          <th className="px-6 py-3 rounded-tl-2xl">Subject ID</th>
          <th className="px-6 py-3 ">Subject Name</th>
          <th className="px-6 py-3 rounded-tr-2xl">Edit Semester</th>
        </tr>
      </thead>
      <tbody>
        {semesters.length > 0 ? (
          semesters.map((semester, idx) => (
            <tr
              key={semester._id}
              className={`transition-colors ${
                idx % 2 === 0
                  ? "bg-emerald-100"
                  : "bg-emerald-200"
              }`}
            >
              <td className="px-6 py-4 font-mono text-gray-800">
                {semester._id}
              </td>
              <td className="px-6 py-4 font-medium">{semester.semester}</td>
              <td className="px-6 py-4 flex gap-2">
                <button onClick={()=>handleEdit(semester._id, semester.semester)} className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition">
                  edit
                </button>
                <button onClick={() => handleDelete(semester._id)} className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition">
                  delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan="2"
              className="px-6 py-4 text-center text-gray-500 italic"
            >
              No subject found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>


  )
}

export default Semester;