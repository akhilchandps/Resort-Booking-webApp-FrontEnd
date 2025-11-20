import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function BackButton({ path }) {

  return (
    <Link to={"/"}> <button
      className=" cursor-pointer flex items-center gap-2 bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
    >
      <ArrowLeft size={18} />
      Back To Home
    </button>
          </Link>

  );
}

export default BackButton;
