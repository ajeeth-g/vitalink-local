import { useState } from "react";

export default function ToggleSwitch() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div
      onClick={() => setEnabled(!enabled)}
      className={`w-18 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
        enabled ? "bg-[#8FB0D7]" : "bg-gray-300"
      }`}
    >
      <div
        className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
          enabled ? "translate-x-10" : "translate-x-0"
        }`}
      ></div>
    </div>
  );
}
