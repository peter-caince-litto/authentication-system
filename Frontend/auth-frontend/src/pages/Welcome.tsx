import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const fullName = localStorage.getItem("fullName");

  useEffect(() => {
    if (!localStorage.getItem("token")) navigate("/login");
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="w-2/3 max-w-3xl mx-auto mt-32 p-16 bg-gray-100 rounded-3xl shadow-xl text-center">
      <h2 className="text-6xl font-bold mb-8 text-gray-800">Welcome</h2>
      <p className="text-3xl mb-12 text-gray-700">
        Hello, {fullName || "User"}!
      </p>
      <button
        onClick={handleLogout}
        className="px-12 py-6 bg-blue-600 text-white text-2xl font-semibold rounded-2xl shadow hover:bg-blue-700 transition-colors duration-200"
      >
        Logout
      </button>
    </div>
  );

};

export default Welcome;
