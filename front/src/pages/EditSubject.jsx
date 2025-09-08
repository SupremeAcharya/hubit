import React, { useContext } from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useFormik } from 'formik';
import { toast } from 'react-toastify';


const EditSubject = () => {

    const { token, navigate } = useContext(AuthContext);
    const {id} = useParams();
    const [searchParams] = useSearchParams();
  const name = searchParams.get("name");
  console.log(name);

    const formik = useFormik({
        initialValues: {
          subjectName: `${name}`,
        },
        onSubmit:async (values) => {
          try {
            const response = await fetch(`http://localhost:3001/api/subject/${id}`, {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(values),
            });
            const data = await response.json();
            if (response.ok) {
                // Handle successful edit, e.g., navigate to a different page or show a success message
                console.log(data);
                navigate("/dashboard/subject");
                toast.success(data?.msg || "subject updated successfully");
            }
        } catch (error) {
            console.error("Error editing subject:", error);
        }
        },
      });
  
  return (
      <form
  onSubmit={formik.handleSubmit}
  className="flex flex-col gap-4 p-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-gray-800 font-bold rounded-2xl shadow-lg w-full max-w-md mx-auto"
>
  {/* Title */}
  <div className="text-center text-2xl">Edit Subject</div>

  {/* Subject Name Input */}
  <div className="flex flex-col gap-1">
    <label htmlFor="subjectName" className="text-lg text-white font-medium">
      Subject
    </label>
    <input
      id="subjectName"
      name="subjectName"
      type="text"
      onChange={formik.handleChange}
      value={formik.values.subjectName}
      className="p-2 rounded-lg border outline-red-00 border-indigo-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    />
  </div>

  {/* Submit */}
  <button
    type="submit"
    className="bg-indigo-400 text-black font-semibold p-2 rounded-xl hover:bg-indigo-500 transition"
  >
    Submit
  </button>
</form>

  )
}
export default EditSubject;