import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Subject = () => {

    const { token, navigate } = useContext(AuthContext);
    const [subjects, setSubject] = useState([]);


    const handleEdit = (id, name) => {
        navigate(`/dashboard/subject/${id}/edit?name=${name}`);
    };

    const handleDelete = async (id) => {
        try {
                    if (window.confirm("Are you sure you want to delete this subject?")) {
            const response = await fetch(`http://localhost:3001/api/subject/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();
            if (response.ok) {
                toast.success(data?.msg || "subject deleted successfully");
                setSubject(subjects.filter(subject => subject._id !== id));
            } else {
                toast.error(data.message || "Failed to delete subject");  
            }
          }
        } catch (error) {
            console.error("Error deleting subject:", error);
            toast.error("An error occurred while deleting the subject");
        }
    };

    const fetchProgram = async () => {
        try {
            const response = await fetch( "http://localhost:3001/api/subject",
                {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
          },
        }
                    );
                    const data = await response.json();
                    if (response.ok) {
                        setSubject(data?.subject);
                    } else {
                      toast.success(data.message);
                    }
        } catch (error) {
            console.error("Error fetching subject:", error);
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
        <tr className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-base">
          <th className="px-6 py-3 rounded-tl-2xl">Subject ID</th>
          <th className="px-6 py-3 ">Subject Name</th>
          <th className="px-6 py-3 rounded-tr-2xl">Edit Subject</th>
        </tr>
      </thead>
      <tbody>
        {subjects.length > 0 ? (
          subjects.map((subject, idx) => (
            <tr
              key={subject._id}
              className={`transition-colors ${
                idx % 2 === 0
                  ? " bg-indigo-100"
                  : "bg-indigo-200"
              }`}
            >
              <td className="px-6 py-4 font-mono text-gray-800">
                {subject._id}
              </td>
              <td className="px-6 py-4 font-medium">
                {subject.subjectName}
              </td>
              <td className="px-6 py-4 flex gap-2">
                <button onClick={()=>handleEdit(subject._id, subject.subjectName)} className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  edit
                </button>
                <button onClick={() => handleDelete(subject._id)} className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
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

export default Subject;