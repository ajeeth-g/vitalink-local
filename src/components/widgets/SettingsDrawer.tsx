import React from "react";

interface SettingsItem {
  title: string;
  icon: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
}

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onDisconnectClick: () => void;
  settingsItems: SettingsItem[];
}

export const SettingsDrawer = ({
  isOpen,
  onClose,
  onDisconnectClick,
  settingsItems,
}: SettingsDrawerProps) => {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed inset-y-0 right-0 w-full max-w-md bg-[#EDF8F9] z-50 shadow-xl transform transition-transform duration-300 ease-in-out rounded-tl-4xl rounded-bl-4xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full space-y-4 overflow-y-auto rounded-tl-4xl rounded-bl-4xl">
          <div className="flex justify-between items-center bg-[#BFD4E9] px-8 py-4">
            <h2 className="text-xl font-normal text-[#14235C]">Settings</h2>
            <button
              onClick={onClose}
              className="text-gray-500 p-2 rounded-full hover:bg-gray-200 hover:cursor-pointer"
            >
              <img src="/cancel.svg" alt="cancel icon" className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 px-8 py-2">
            {settingsItems.map((item, index) => (
              <div key={index} className="pb-4">
                <div className="flex justify-between items-center">
                  <h3 className="flex items-center gap-4 text-lg font-normal mb-1 text-[#14235C]">
                    {item.icon}
                    {item.title}
                  </h3>
                  {item.action}
                </div>
                {item.description && (
                  <p className="text-sm text-[#93AFA8]">{item.description}</p>
                )}
              </div>
            ))}

            <div className="pt-2">
              <div
                className="flex items-center gap-4 text-lg font-normal mb-1 text-[#FF512E] cursor-pointer"
                onClick={onDisconnectClick}
              >
                <img
                  src="/deconnection.svg"
                  alt="Key icon"
                  className="w-6 h-6"
                />
                Disconnection
              </div>
              <p className="text-sm text-[#93AFA8] mb-3">Tap to exit the app</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};