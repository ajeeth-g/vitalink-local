// Importing components from the reference code
import { useState } from "react";
import avatar from "/public/generic-avatar.png";
import CountryDropdown from "@/components/widgets/CountryDropdown";
import ToggleSwitch from "@/components/widgets/ToggleSwitch";
import Breadcrumb from "@/components/ui/Breacrumb";
import { ProfileAvatar } from "@/components/widgets/ProfileAvatar";
import { Card } from "@/components/ui";
import France from "/public/France.svg";
import England from "/public/England.svg";
import IvoryCoast from "/public/ivory-coast.svg";
import Mali from "/public/Mali.svg";
import Senegal from "/public/Senegal.svg";

const countries = [
  {
    name: "Senegal",
    icon: <img src={Senegal} alt="Senegal" className="w-5 h-5" />,
  },
  {
    name: "Gambia",
    icon: <img src={IvoryCoast} alt="ivory-coast" className="w-5 h-5" />,
  },
  {
    name: "Mali",
    icon: <img src={Mali} alt="Mali" className="w-5 h-5" />,
  },
];

const languages = [
  {
    name: "France",
    icon: <img src={France} alt="France" className="w-5 h-5" />,
  },
  {
    name: "England",
    icon: <img src={England} alt="England" className="w-5 h-5" />,
  },
];

const DisconnectModal = ({
  isOpen,
  onClose,
  onConfirm,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/30 z-50" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div
          className="bg-white rounded-4xl shadow-lg w-full max-w-md p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-xl font-medium text-[#14235C] mb-4">
            Are you sure you want to exit the app?
          </h3>

          <h6 className="text-sm text-[#93AFA8] ">
            Your data is backed up in the system and securely protected. You can
            return whenever you want.
          </h6>

          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={onClose}
              className="text-[#14235C] font-medium text-lg border-2 border-[#8fb0d7] hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-full transition-all duration-300"
            >
              Yes
            </button>

            <button
              onClick={onConfirm}
              className="bg-[#8fb0d7] text-white font-medium text-lg border-2 border-[#8fb0d7] hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-full transition-all duration-300"
            >
              Non
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// Drawer Component
const SettingsDrawer = ({
  isOpen,
  onClose,
  onDisconnectClick,
}: {
  isOpen: boolean;
  onClose: () => void;
  onDisconnectClick: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-[496px] bg-[#EDF8F9] z-50 shadow-xl transform transition-transform duration-300 ease-in-out translate-x-0">
        <div className="h-full space-y-4 overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center bg-[#BFD4E9] px-4 py-4">
            <h2 className="text-xl font-normal text-[#14235C]">Settings</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100"
            >
              <img src="/cancel.svg" alt="cancel icon" className="w-4 h-4" />{" "}
            </button>
          </div>

          {/* Content */}
          <div className="space-y-2 px-4 py-2">
            {/* Country Setting */}
            <div className="pb-4">
              <div className="flex justify-between items-center">
                <h3 className=" flex items-center gap-4 text-lg font-normal mb-1 text-[#14235C]">
                  <img src="/Pays.svg" alt="pays icon" className="w-6 h-6" />
                  Pays
                </h3>
                <CountryDropdown items={countries} />
              </div>
              <p className="text-sm text-[#93AFA8]">
                Country where you need care
              </p>
            </div>

            {/* Language Setting */}
            <div className="pb-4">
              <div className="flex justify-between items-center">
                <h3 className="flex items-center gap-4 text-lg font-normal mb-1 text-[#14235C]">
                  <img
                    src="/Language.svg"
                    alt="Language icon"
                    className="w-6 h-6"
                  />
                  Language
                </h3>
                <CountryDropdown items={languages} />
              </div>
              <p className="text-sm text-[#93AFA8]">Account language</p>
            </div>

            {/* Password Setting */}
            <div className="pb-4">
              <div className="flex justify-between items-center">
                <h3 className="flex items-center gap-4 text-lg font-normal mb-1 text-[#14235C]">
                  <img src="/Block.svg" alt="Block icon" className="w-6 h-6" />
                  Pass motto
                </h3>
              </div>
              <div className="flex items-center mt-2">
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-1 bg-black rounded-full"
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Two-factor Authentication */}
            <div className=" pb-4">
              <div className="flex justify-between items-center">
                <h3 className="flex items-center gap-4 text-lg font-normal mb-1 text-[#14235C]">
                  <img src="/Key.svg" alt="Key icon" className="w-6 h-6" />{" "}
                  Double authentication
                </h3>
                <ToggleSwitch />
              </div>
              <p className="text-sm text-[#93AFA8]">
                Extra protection when you log in to your account
              </p>
            </div>

            {/* Document Security */}
            <div className=" pb-4">
              <div className="flex justify-between items-center">
                <h3 className="flex items-center gap-4 text-lg font-normal mb-1 text-[#14235C]">
                  <img
                    src="/Protect.svg"
                    alt="Protect icon"
                    className="w-6 h-6"
                  />{" "}
                  Documents figures
                </h3>
              </div>
              <p className="text-sm text-[#93AFA8]">
                All your documents protected with the highest security standards
              </p>
            </div>

            {/* Disconnect Button */}
            <div className="pt-2">
              <div
                className="flex items-center gap-4 text-lg font-normal mb-1 text-[#FF512E] cursor-pointer"
                onClick={onDisconnectClick}
              >
                <img
                  src="/deconnection.svg"
                  alt="Key icon"
                  className="w-6 h-6"
                />{" "}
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

export default function MedicalFileSettingsPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // State for drawer
  const [isDisconnectModalOpen, setIsDisconnectModalOpen] = useState(false); // State for disconnect modal

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const handleDisconnectClick = () => {
    setIsDrawerOpen(false); // Close the drawer
    setIsDisconnectModalOpen(true); // Open the disconnect modal
  };

  const handleConfirmDisconnect = () => {
    setIsDisconnectModalOpen(false);
    // Here you would typically add your logout/disconnect logic
    alert("User disconnected");
  };

  const handleEditClick = () => {
    alert("Edit clicked!");
  };

  const medicalFields = [
    { label: "Blood group:", value: "A+", icon: "/public/bloodGroup.svg" },
    {
      label: "Chronic viral infections (including HIV)",
      value: "Not communicated",
      icon: "/public/viralHiv.png",
    },
    {
      label: "Is taking antiretroviral therapy (ART)",
      value: "Not communicated",
      icon: "/public/artVirus.svg",
    },
    {
      label: "Allergies",
      value: "Not communicated",
      icon: "/public/allergies.svg",
    },
    {
      label: "Treatment",
      value: "Not communicated",
      icon: "/public/bandage.png",
    },
    {
      label: "Social factors",
      value: "Not communicated",
      icon: "/public/smoke.svg",
    },
    {
      label: "Past surgeries",
      value: "Not communicated",
      icon: "/public/sissors.png",
    },
  ];

  const vaccinations = [
    "BCG",
    "HBV",
    "OPV",
    "RTS,S",
    "IPV",
    "MMR",
    "HepA",
    "MCV",
  ];

  const breadcrumbItems = [
    { name: "Home", to: "/medical-file-settings" },
    { name: "Account" },
  ];

  return (
    <div className="p-4 text-sm bg-[#edf8f9] text-slate-700">
      <SettingsDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onDisconnectClick={handleDisconnectClick}
      />

      <DisconnectModal
        isOpen={isDisconnectModalOpen}
        onClose={() => setIsDisconnectModalOpen(false)}
        onConfirm={handleConfirmDisconnect}
      />

      <div className="text-xs breadcrumbs text-slate-500">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <ProfileAvatar imageUrl={avatar} onEditClick={handleEditClick} />

            <div className="flex flex-col gap-2">
              <p className="text-xl font-normal">Ismael Diallo</p>
              <p className="text-xs text-[#93AFA8]">
                07/03/1990 (34 years old) male
              </p>
            </div>
          </div>

          <button
            onClick={toggleDrawer}
            className="p-2 hover:bg-gray-200 hover:cursor-pointer rounded-full transition-colors"
          >
            <img src="/settings.svg" alt="settings icon" className="w-6 h-6" />
          </button>
        </div>

        <Card>
          <h2 className="text-lg font-semibold mb-4 text-[#14235C]">
            Personal data:
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#14235C]">
            {/* NIN */}
            <div className="flex items-center gap-2">
              <img
                src="/public/userCard.svg"
                alt="card icon"
                className="w-6 h-6"
              />
              <span>NIN 09612675</span>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-2">
              <img src="/public/pen.svg" alt="pen icon" className="w-6 h-6" />
              <span>+221 490 388 038</span>
            </div>

            {/* Languages */}
            <div className="flex items-center gap-2">
              <img
                src="/public/globe.svg"
                alt="globe icon"
                className="w-6 h-6"
              />
              <div className="flex gap-4">
                <button
                  type="button"
                  className={`px-4 py-1 rounded-full border-2 text-sm border-[#BFD4E9]  hover:cursor-pointer transition bg-[#BFD4E9]
                  }`}
                >
                  French
                </button>
                <button
                  type="button"
                  className="px-4 py-1 rounded-full border-2 text-sm border-[#BFD4E9]  hover:cursor-pointer transition bg-[#BFD4E9]"
                >
                  Soussou
                </button>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-2">
              <img src="/public/mail.svg" alt="mail icon" className="w-6 h-6" />
              <span>ismael.diallo@gmail.com</span>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2">
              <img
                src="/public/locatiom.svg"
                alt="location icon"
                className="w-6 h-6"
              />
              <span>
                Colonel Tiegboro Avenue, Kaloum District, Conakry, Guinea
              </span>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold mb-6">Medical Information:</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {medicalFields.map((item, i) => (
              <div key={i} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <img src={item.icon} alt="" className="w-6 h-6" />
                  <span className="text-sm">{item.label}</span>
                </div>
                <button
                  type="button"
                  className="px-4 py-1 rounded-full text-sm border border-[#BFD4E9] bg-[#BFD4E9] text-[#14235C] w-fit"
                >
                  {item.value}
                </button>
              </div>
            ))}

            {/* Medical History File */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <img src="/public/fileList.svg" alt="" className="w-4 h-4" />
                <span className="text-sm">Medical history</span>
              </div>
              <div className="flex items-center gap-2 bg-[#BFD4E9] p-4 rounded-md text-sm text-[#14235C]">
                <img src="/public/file.svg" alt="pdf" className="w-6 h-6" />
                <span>Medical_File_Ismael_Diallo.pdf</span>
                <img
                  src="/public/Download.svg"
                  alt="Download"
                  className="w-5 h-5 ml-auto cursor-pointer"
                />
              </div>
            </div>

            {/* Vaccinations */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <img src="/public/injection.svg" alt="" className="w-4 h-4" />
                <span className="text-sm">Vaccinations</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {vaccinations.map((vax) => (
                  <span
                    key={vax}
                    className="px-3 py-1 rounded-full text-sm border border-[#BFD4E9] bg-[#BFD4E9] text-[#14235C] "
                  >
                    {vax}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
          <button className="bg-[#BFD4E9] text-[#14235C] font-medium text-lg border-2 border-[#BFD4E9] hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-xl transition-all duration-300">
            {" "}
            <img src="/public/pen.svg" alt="edit" className="w-6 h-6" />{" "}
            Modifier
          </button>
        </div>
      </div>
    </div>
  );
}
