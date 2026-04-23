import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";

function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userName = JSON.parse(localStorage.getItem("auth")) || {};

  const logoutfun = () => {
    // localStorage.removeItem("auth");
    // localStorage.removeItem("user")
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="
      w-full 
      bg-[rgb(211,131,147)] 
      px-4 sm:px-6 md:px-10 
      py-3 
      flex flex-col md:flex-row 
      items-center 
      justify-between 
      gap-3 md:gap-0
    ">

      <h2 className="text-white text-base sm:text-lg md:text-xl font-semibold text-center md:text-left">
        {userName?.user?.name}
      </h2>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-white text-sm sm:text-base md:text-lg">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/users" className="hover:underline">Users</Link>
        <Link to="/add-user" className="hover:underline">Add User</Link>
      </div>

      <div className="flex items-center gap-3">
        <img
          src={userName?.user?.profilePic}
          alt="user-icon"
          className="w-8 h-8 rounded-full object-cover"
        />

        <button
          onClick={logoutfun}
          className="
            bg-white text-black 
            px-3 py-1 
            rounded-lg 
            text-sm sm:text-base
            cursor-pointer 
            hover:bg-gray-200 
            transition
          "
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default Navbar;