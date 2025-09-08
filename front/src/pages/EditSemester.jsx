import React, { useContext } from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useFormik } from 'formik';
import { toast } from 'react-toastify';


const EditSemester = () => {

    const { token, navigate } = useContext(AuthContext);
    const {id} = useParams();
    const [searchParams] = useSearchParams();
  const name = searchParams.get("name");
  console.log(name);

    const formik = useFormik({
        initialValues: {
          semester: `${name}`,
        },
        onSubmit:async (values) => {
          try {
            const response = await fetch(`http://localhost:3001/api/semester/${id}`, {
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
                navigate("/dashboard/semester");
                toast.success(data?.msg || "Semester updated successfully");
            }
        } catch (error) {
            console.error("Error editing semester:", error);
        }
        },
      });
  
  return (
    <form
  onSubmit={formik.handleSubmit}
  className="flex flex-col gap-4 p-6 bg-gradient-to-r from-green-600 to-emerald-600 font-bold rounded-2xl shadow-lg w-full max-w-md mx-auto"
>
  {/* Email */}
    <div className='text-center text-2xl'>Edit Semester</div>
  <div className="flex flex-col gap-1">
    <label htmlFor="progarm" className="text-lg font-medium">
      Semester
    </label>
    <input
      id="semester"
      name="semester"
      type="semester"
      onChange={formik.handleChange}
      value={formik.values.semester}
      className="p-2 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
    />
  </div>

  {/* Submit */}
  <button
    type="submit"
    className="bg-amber-400 text-black font-semibold p-2 rounded-xl hover:bg-amber-500 transition"
  >
    Submit
  </button>
</form>
  )
}
export default EditSemester;