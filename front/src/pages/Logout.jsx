import React from 'react'
// import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Logout = () => {
    // const {navigate} = useContext(AuthContext);
  return (
    <>
    <div>you are Logged out</div>
    <div>
       <Link to={"/"}>
         <button>Login</button>
       </Link>
    </div>
    </>
  )
}

export default Logout;