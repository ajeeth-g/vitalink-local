import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import { CustomDropdown, ProfileAvatar } from "@/components/widgets";
import { Mic } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import IvoryCoast from "/public/ivory-coast.svg";
import Mali from "/public/Mali.svg";
import avatar from "/public/profile.png";
import Senegal from "/public/Senegal.svg";
import { ChipGroup } from "@/components/widgets/ChipGroup";
import { TextInput } from "@/components/widgets/TextInput";

const phoneNumbers = [
  {
    name: "+224",
    icon: <img src={Senegal} alt="+224" className="w-5 h-5" />,
  },
  {
    name: "+91",
    icon: <img src={IvoryCoast} alt="ivory-coast" className="w-5 h-5" />,
  },
  {
    name: "+223",
    icon: <img src={Mali} alt="Mali" className="w-5 h-5" />,
  },
];
export default function MedicalFileCreatePage1() {
  const [formData, setFormData] = useState({
    gender: "",
    nin: "",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    languages: [] as string[],
    languageOther: "",
    phone: "",
    email: "",
    address: "",
    municipality: "",
    emergencyName: "",
    emergencyPhone: "",
    would: "",
    paye: "",
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenderSelect = (value: string) => {
    setFormData({ ...formData, gender: value });
  };

  const handleLanguageSelect = (value: string) => {
    setFormData((prev) => {
      const updatedLanguages = prev.languages.includes(value)
        ? prev.languages.filter((v) => v !== value)
        : [...prev.languages, value];

      return { ...prev, languages: updatedLanguages };
    });
  };

  const handleProfileClicked = () => {
    alert("Profile clicked");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    navigate("/dashboard/medical-file-create-2");
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  const breadcrumbItems = [
    { name: "Home", to: "/dashboard" },
    { name: "Appointment" },
  ];

  return (
    <div className="p-4 space-y-6 text-sm bg-[#edf8f9] text-slate-700">
      <div className="text-xs breadcrumbs text-slate-500">
        <Breadcrumb items={breadcrumbItems} />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-center md:justify-start">
          <ProfileAvatar imageUrl={avatar} onEditClick={handleProfileClicked} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Gender Selection */}
          <div className="col-span-2">
            <ChipGroup
              label="Your personal data:"
              items={["Female", "Male"]}
              selected={formData.gender}
              onSelect={handleGenderSelect}
            />
          </div>

          {/* NIN */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="NIN (identification number)"
              name="nin"
              value={formData.nin}
              onChange={handleChange}
              placeholder="07xx"
            />
          </div>

          {/* Name */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="Name and surname"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              icon={<Mic size={18} />}
            />
          </div>

          {/* Date of Birth */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="Date of birth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              placeholder="jj/mm/aaaa"
            />
          </div>

          {/* Language of Communication */}
          <div className="col-span-2 md:col-span-1">
            <ChipGroup
              label="Language of communication"
              items={["French", "English", "Soussou", "Some", "Little ones"]}
              selected={formData.languages}
              onSelect={handleLanguageSelect}
              // otherName="languageOther"
              // otherValue={formData.languageOther}
              onOtherChange={handleChange}
              allowOther
            />
          </div>

          <div className="col-span-2">
            <TextInput
              label="Others"
              name="others"
              value={formData.languageOther}
              onChange={handleChange}
              placeholder="Others"
            />
          </div>

          {/* Phone Number */}
          <div className="col-span-2 md:col-span-1">
            <label className="block text-base sm:text-lg font-normal text-slate-700 mb-1">
              Phone number
            </label>
            <div className="flex flex-col sm:flex-row  gap-2">
              <CustomDropdown items={phoneNumbers} />

              <div className="flex flex-col md:flex-row w-full gap-2">
                <TextInput
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="|(xxx) xxx-xxx"
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
            />
          </div>

          {/* Residential Address */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="Residential address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
            />
          </div>

          {/* Would */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="Would"
              name="would"
              value={formData.would}
              onChange={handleChange}
              placeholder="Would"
            />
          </div>

          {/* Municipality/District */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="Municipality/District"
              name="municipality"
              value={formData.municipality}
              onChange={handleChange}
              placeholder="Municipality/District"
            />
          </div>

          {/* Paye */}
          <div className="col-span-2 md:col-span-1">
            <TextInput
              label="Paye"
              name="paye"
              value={formData.paye}
              onChange={handleChange}
              placeholder="Paye"
            />
          </div>
        </div>

        <div className="my-6 h-0.5 bg-gray-300 w-full"></div>

        {/* Emergency Contact */}
        <div>
          <label className="block text-slate-500 text-xs mb-2">
            Emergency Contact Information
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextInput
              label="Name of contact person"
              name="emergencyName"
              value={formData.emergencyName}
              onChange={handleChange}
              placeholder="Name"
            />

            <div>
              <label className="block text-lg font-normal text-slate-700 mb-1">
                Phone number
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <CustomDropdown items={phoneNumbers} />

                <TextInput
                  name="phone"
                  value={formData.emergencyName}
                  onChange={handleChange}
                  placeholder="|(xxx) xxx-xxx"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row sm:justify-end gap-4 pt-4">
          <Button onClick={handleCancel} type="button" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Continue
          </Button>
        </div>
      </form>
    </div>
  );
}
