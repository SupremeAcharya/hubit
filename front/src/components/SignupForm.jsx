import { useFormik } from 'formik';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const SignupForm = () => {
  const { setToken, setUser, navigate} = useContext(AuthContext);

  const formik = useFormik({
    initialValues: {
      password: '',
      email: '',
    },
    onSubmit:async (values) => {
      try {
        const response = await fetch(
          "http://localhost:3001/api/auth/login",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          }
        );
        const data = await response.json();
        if (response.ok) {
          toast.success(data?.message || "Login successfull");
          formik.resetForm();
          localStorage.setItem("token", data?.token);
          setToken(data?.token);
          navigate("/dashboard");
        }
      } catch (error) {
        toast.error(error.message || "Something went wrong");
      }
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="flex flex-col gap-6 p-8 bg-gradient-to-br from-indigo-700 to-indigo-900 text-white rounded-2xl shadow-2xl w-full max-w-md mx-auto border border-indigo-500"
    >
      {/* Title */}
      <h2 className="text-2xl font-bold text-center tracking-wide drop-shadow-md">
        Login to Your Account
      </h2>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium tracking-wide">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          onChange={formik.handleChange}
          value={formik.values.email}
          className="p-3 rounded-lg border border-indigo-300 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-gradient-to-b from-indigo-300 to-indigo-500 focus:border-amber-400 transition duration-200 hover:-translate-y-0.5"
        />
      </div>

      {/* Password */}
      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium tracking-wide">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          onChange={formik.handleChange}
          value={formik.values.password}
          className="p-3 rounded-lg border border-indigo-300 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-gradient-to-b from-indigo-300 to-indigo-500 focus:border-amber-400 transition duration-200 hover:-translate-y-0.5"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="bg-amber-400 text-black font-semibold p-3 rounded-xl shadow-md hover:bg-amber-500 hover:shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5"
      >
        Submit
      </button>

      {/* Extra */}
      <p className="text-xs text-center text-gray-300 mt-2">
        Don’t have an account?{" "}
        <span className="text-amber-300 hover:underline cursor-pointer">
          Sign up
        </span>
      </p>
    </form>
  );
};

export default SignupForm;



// import { useFormik } from 'formik';
// import { useContext } from 'react';
// import { AuthContext } from '../context/AuthContext.jsx';
// import { toast } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';




// const SignupForm = () => {
//   // Note that we have to initialize ALL of fields with values. These
//   // could come from props, but since we don’t want to prefill this form,
//   // we just use an empty string. If we don’t do this, React will yell
//   // at us.

//     const { setToken, setUser, navigate} = useContext(AuthContext);
    

//   const formik = useFormik({
//     initialValues: {
//       password: '',
//       email: '',
//     },
//     onSubmit:async (values) => {
//       try {
//         const response = await fetch(
//           "http://localhost:3001/api/auth/login",
//           {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(values),
//           }
//         );
//         const data = await response.json();
//         if (response.ok) {
//           toast.success(data?.message || "Login successfull");
//           formik.resetForm();
//           localStorage.setItem("token", data?.token);
//           setToken(data?.token);
//         //   setUser(data?.user);
//           navigate("/dashboard");
//         }
//       } catch (error) {
//         toast.error(error.message || "Something went wrong");
//       }
//     },
//   });
//   return (
//     <form
//   onSubmit={formik.handleSubmit}
//   className="flex flex-col gap-4 p-6 bg-blue-800 text-white rounded-2xl shadow-lg w-full max-w-md mx-auto"
// >
//   {/* Email */}
//   <div className="flex flex-col gap-1">
//     <label htmlFor="email" className="text-sm font-medium">
//       Email Address
//     </label>
//     <input
//       id="email"
//       name="email"
//       type="email"
//       onChange={formik.handleChange}
//       value={formik.values.email}
//       className="p-2 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
//     />
//   </div>

//   {/* Password */}
//   <div className="flex flex-col gap-1">
//     <label htmlFor="password" className="text-sm font-medium">
//       Password
//     </label>
//     <input
//       id="password"
//       name="password"
//       type="password"
//       onChange={formik.handleChange}
//       value={formik.values.password}
//       className="p-2 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
//     />
//   </div>

//   {/* Submit */}
//   <button
//     type="submit"
//     className="bg-amber-400 text-black font-semibold p-2 rounded-xl hover:bg-amber-500 transition"
//   >
//     Submit
//   </button>
// </form>

//   );
// };
// export default SignupForm;