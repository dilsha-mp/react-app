import { NavLink } from "react-router-dom";

function Navbar() {
const activeLink = "text-white font-semibold";
  const normalLink = "text-black-600 hover:text-blue-400";


  return (
    <nav className="bg-gray-600 p-4 shadow-md flex items-center justify-between">

      <h1 className="text-xl font-bold text-white">My React App</h1>

      <div className="flex gap-6">
        <NavLink to="/" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
          About
        </NavLink>
        <NavLink to="/user/1" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
          User
        </NavLink>
      </div>
    </nav>
  );
}




export default Navbar;
