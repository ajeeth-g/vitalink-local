import React from "react";
import { Pencil } from "lucide-react";

interface ProfileAvatarProps {
  imageUrl: string;
  onEditClick: () => void;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  imageUrl,
  onEditClick,
}) => {
  return (
    <div className="relative w-36 h-36">
      <img
        src={imageUrl}
        alt="Profile"
        className="w-full h-full object-cover rounded-full shadow"
      />
      <button
        onClick={onEditClick}
        className="absolute bottom-0 right-0 bg-[#BFD4E9] hover:bg-blue-500 hover:cursor-pointer text-white p-2 rounded-full shadow-md"
      >
        <Pencil className="w-4 h-4" />
      </button>
    </div>
  );
};