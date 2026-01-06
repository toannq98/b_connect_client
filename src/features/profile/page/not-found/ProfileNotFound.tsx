import BackNav from "@/components/BackNav";
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProfileNotFound: React.FC = () => {
  const { userName } = useParams();
  const navigate = useNavigate();

  return (
    <>
      <BackNav pageName="Profile" />
      <div className="flex flex-col w-full bg-white text-gray-900">
        {/* Cover area */}
        <div className="w-full h-40 bg-gray-200" />

        {/* Avatar + username */}
        <div className="px-6 -mt-12">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-gray-300 border-4 border-white" />
          {/* Username */}
          <div className="mt-2 font-semibold text-lg text-gray-800">
            @{userName}
          </div>
        </div>

        {/* Message */}
        <div className="mt-10 px-6">
          <h2 className="text-2xl font-bold mb-2">
            This account doesn’t exist
          </h2>
          <p className="text-gray-500">Try searching for another account.</p>
        </div>

        {/* Back button */}
        <div className="px-6 mt-8">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition"
          >
            ⬅ Back to home
          </button>
        </div>
      </div>
    </>
  );
};

export default ProfileNotFound;
