import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Program = () => {

    const { token, setToken, navigate } = useContext(AuthContext);
    const [programs, setPrograms] = useState([]);

    const handleEdit = (id, name) => {
        navigate(`/dashboard/program/${id}/edit?name=${name}`);
    };

    const handleDelete = async (id) => {
        try {
          if (window.confirm("Are you sure you want to delete this program?")) {
            const response = await fetch(`http://localhost:3001/api/program/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();
            if (response.ok) {
                toast.success(data?.msg || "program deleted successfully");
                setPrograms(programs.filter(program => program._id !== id));
            } else {
                toast.error(data.message || "Failed to delete program");  
            }
          }
        } catch (error) {
            console.error("Error deleting program:", error);
            toast.error("An error occurred while deleting the program");
        }
    };


    const fetchProgram = async () => {
        try {
            const response = await fetch( "http://localhost:3001/api/program",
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
                        setPrograms(data?.program);
                        console.log(programs)
                    } else {
                      toast.success(data.message);
                    }
        } catch (error) {
            console.error("Error fetching program:", error);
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
        <tr className="bg-gradient-to-r from-orange-500 to-pink-500 text-white text-base">
          <th className="px-6 py-3 rounded-tl-2xl">Program ID</th>
          <th className="px-6 py-3 ">Program Name</th>
          <th className="px-6 py-3 rounded-tr-2xl">Set</th>
        </tr>
      </thead>
      <tbody>
        {programs.length > 0 ? (
          programs.map((program, idx) => (
            <tr
              key={program._id}
              className={`transition-colors ${
                idx % 2 === 0
                  ? "bg-pink-100"
                  : "bg-pink-200"
              }`}
            >
              <td className="px-6 py-4 font-mono text-gray-800">
                {program._id}
              </td>
              <td className="px-6 py-4 font-medium">
                {program.programName}
              </td>
              <td className="px-6 py-4 flex gap-2">
                <button onClick={()=>handleEdit(program._id, program.programName)} className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition">
                  edit
                </button>
                <button onClick={() => handleDelete(program._id)} className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition">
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
              No programs found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>


  )
}

export default Program;