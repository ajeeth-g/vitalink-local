import { Card } from "@/components/ui";
import Breadcrumb from "@/components/ui/Breadcrumb";
import {
  ConfirmModal,
  FileDownloadItem,
  InfoCardItem,
  MedicalInfoItem,
  ProfileAvatar,
  SettingsDrawer,
  ToggleSwitch,
  VaccinationTags,
  CustomDropdown,
} from "@/components/widgets";
import { useState } from "react";
import England from "/public/England.svg";
import France from "/public/France.svg";
import avatar from "/public/generic-avatar.png";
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

export default function MedicalFileSettingsPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDisconnectModalOpen, setIsDisconnectModalOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
    document.body.style.overflow = isDrawerOpen ? "auto" : "hidden";
  };

  const handleDisconnectClick = () => {
    setIsDrawerOpen(false);
    setIsDisconnectModalOpen(true);
    document.body.style.overflow = "auto";
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    document.body.style.overflow = "auto";
  };

  const handleConfirmDisconnect = () => {
    setIsDisconnectModalOpen(false);
    alert("User disconnected");
  };

  const handleEditClick = () => alert("Edit clicked!");
  const handleDownloadFile = () => alert("Downloading file...");

  const settingsItems = [
    {
      title: "Pays",
      icon: <img src="/Pays.svg" alt="pays icon" className="w-6 h-6" />,
      description: "Country where you need care",
      action: <CustomDropdown items={countries} />,
    },
    {
      title: "Language",
      icon: <img src="/Language.svg" alt="Language icon" className="w-6 h-6" />,
      description: "Account language",
      action: <CustomDropdown items={languages} />,
    },
    {
      title: "Pass motto",
      icon: <img src="/Block.svg" alt="Block icon" className="w-6 h-6" />,
      action: (
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-1 h-1 bg-black rounded-full"></div>
          ))}
        </div>
      ),
    },
    {
      title: "Double authentication",
      icon: <img src="/Key.svg" alt="Key icon" className="w-6 h-6" />,
      description: "Extra protection when you log in to your account",
      action: <ToggleSwitch />,
    },
    {
      title: "Documents figures",
      icon: <img src="/Protect.svg" alt="Protect icon" className="w-6 h-6" />,
      description:
        "All your documents protected with the highest security standards",
    },
  ];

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
        onClose={handleCloseDrawer}
        onDisconnectClick={handleDisconnectClick}
        settingsItems={settingsItems}
      />

      <ConfirmModal
        isOpen={isDisconnectModalOpen}
        onClose={() => setIsDisconnectModalOpen(false)}
        onConfirm={handleConfirmDisconnect}
        title="Are you sure you want to exit the app?"
        description="Your data is backed up in the system and securely protected. You can return whenever you want."
        confirmText="Yes"
        cancelText="Non"
      />

      <div className="text-xs breadcrumbs text-slate-500">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <ProfileAvatar imageUrl={avatar} onEditClick={handleEditClick} />
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <p className="text-xl font-normal">Ismael Diallo</p>
              <p className="text-xs text-[#93AFA8]">
                07/03/1990 (34 years old) male
              </p>
            </div>
          </div>

          <div className="flex sm:block justify-center">
            <button
              onClick={toggleDrawer}
              className="p-2 hover:bg-gray-200 hover:cursor-pointer rounded-full transition-colors"
              aria-label="Open settings"
            >
              <img
                src="/settings.svg"
                alt="settings icon"
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>

        <Card>
          <h2 className="text-lg font-medium text-center lg:text-start mb-4">
            Personal data:
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-[#14235C]">
            <InfoCardItem icon="/public/userCard.svg" label="NIN 09612675" />

            <InfoCardItem icon="/public/pen.svg" label="+221 490 388 038" />

            <InfoCardItem
              icon="/public/globe.svg"
              label="Languages"
              action={
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2 lg:gap-4">
                  <button className="px-4 py-1 rounded-full border-2 text-sm border-[#BFD4E9] bg-[#BFD4E9] whitespace-nowrap">
                    French
                  </button>
                  <button className="px-4 py-1 rounded-full border-2 text-sm border-[#BFD4E9] bg-[#BFD4E9] whitespace-nowrap">
                    Soussou
                  </button>
                </div>
              }
            />

            <InfoCardItem
              icon="/public/mail.svg"
              label="ismael.diallo@gmail.com"
            />

            <InfoCardItem
              icon="/public/locatiom.svg"
              label="Colonel Tiegboro Avenue, Kaloum District, Conakry, Guinea"
            />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg text-center lg:text-start font-medium mb-6">Medical Information:</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 items-center md:items-start gap-8">
            {medicalFields.map((item, i) => (
              <MedicalInfoItem
                key={i}
                icon={item.icon}
                label={item.label}
                value={item.value}
              />
            ))}

            <div className="flex flex-col items-center lg:items-start gap-2">
              <div className="flex items-center gap-2">
                <img src="/public/fileList.svg" alt="" className="w-4 h-4" />
                <span className="text-sm">Medical history</span>
              </div>
              <FileDownloadItem
                fileName="Medical_File_Ismael_Diallo.pdf"
                onDownload={handleDownloadFile}
              />
            </div>

            <div className="flex flex-col items-center lg:items-start gap-2">
              <div className="flex items-center gap-2">
                <img src="/public/injection.svg" alt="" className="w-4 h-4" />
                <span className="text-sm">Vaccinations</span>
              </div>
              <VaccinationTags vaccines={vaccinations} />
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
          <button className="bg-[#BFD4E9] text-[#14235C] font-medium text-lg border-2 border-[#BFD4E9] hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-xl transition-all duration-300">
            <img src="/public/pen.svg" alt="edit" className="w-6 h-6" />
            Modifier
          </button>
        </div>
      </div>
    </div>
  );
}
