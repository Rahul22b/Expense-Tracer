import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <div className="text-xl font-bold">
        Finance Tracker
      </div>

      {/* Links */}
      <div className="flex gap-6 items-center">
        <Link to="/dashboard" className="hover:text-gray-300">
          Dashboard
        </Link>

        <Link to="/income" className="hover:text-gray-300">
          Income
        </Link>

        <Link to="/expense" className="hover:text-gray-300">
          Expense
        </Link>

        <Link to="/categories" className="hover:text-gray-300">
          Categories
        </Link>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
        >
          Logout
        </button>

       

        
      </div>
    </nav>
  );
};

export default Navbar;