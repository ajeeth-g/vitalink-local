import React, { useState } from "react";
// Importing components from the reference code
import { Mic } from "lucide-react";
import { ProfileAvatar } from "../../../components/ProfileAvatar";
import Button from "../../../components/ui/Button";
import { ChipGroup } from "../../../components/ui/ChipGroup";
import PhoneInputWithDropdown from "../../../components/ui/PhoneInputWithDropdown";
import { TextInput } from "../../../components/ui/TextInput";
import avatar from "/public/profile.png";

export default function AddLovedOneForm1Page() {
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenderSelect = (value: string) => {
    setFormData({ ...formData, gender: value });
  };

  const handleLanguageToggle = (value: string) => {
    const updated = formData.languages.includes(value)
      ? formData.languages.filter((v) => v !== value)
      : [...formData.languages, value];
    setFormData({ ...formData, languages: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Form submitted! Check console for data.");
  };

  const handleEditClick = () => {
    alert("Edit clicked!");
  };

  const handleCancel = () => {
    alert("Cancel clicked!");
  };

  return (
    <div className="p-4 space-y-6 text-sm bg-[#edf8f9] text-slate-700">
      <div className="text-xs breadcrumbs text-slate-500">
        <ul className="flex gap-2">
          <li className="hover:underline">Home</li>
          <li>/</li>
          <li className="text-blue-600 font-medium">Appointment</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <ProfileAvatar imageUrl={avatar} onEditClick={handleEditClick} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Gender Selection */}
          <div className="col-span-2">
            <label className="block font-normal mb-2">
              Your personal data:
            </label>
            <ChipGroup
              items={["Female", "Male"]}
              selected={formData.gender}
              onToggle={(value) =>
                handleGenderSelect("chronicInfection", value)
              }
              isMulti={false}
            />
          </div>
          {/* NIN */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">
              NIN (identification number)
            </label>
            <TextInput
              name="nin"
              value={formData.nin}
              onChange={handleChange}
              placeholder="07xx"
            />
          </div>

          {/* Name */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">Name and surname</label>
            <TextInput
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              icon={<Mic size={18} />}
            />
          </div>

          {/* Date of Birth */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">Date of birth</label>
            <TextInput
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              placeholder="jj/mm/aaaa"
            />
          </div>

          {/* Language of Communication */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">
              Language of communication
            </label>
            <ChipGroup
              items={["French", "English", "Soussou", "Some", "Little ones"]}
              selected={formData.languages}
              onToggle={handleLanguageToggle}
              otherValue={formData.languageOther}
              onOtherChange={handleChange}
            />
          </div>

          <div className="col-span-2">
            <TextInput
              name="languageOther"
              value={formData.languageOther}
              onChange={handleChange}
              placeholder="Other language"
            />
          </div>

          {/* Phone Number */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">Phone number</label>
            <PhoneInputWithDropdown />
          </div>

          {/* Email */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">Email</label>
            <TextInput
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
            />
          </div>

          {/* Residential Address */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">
              Residential address
            </label>
            <TextInput
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
            />
          </div>

          {/* Would */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">Would</label>
            <TextInput
              name="would"
              value={formData.would}
              onChange={handleChange}
              placeholder="Would"
            />
          </div>

          {/* Municipality/District */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">
              Municipality/District
            </label>
            <TextInput
              name="municipality"
              value={formData.municipality}
              onChange={handleChange}
              placeholder="Municipality/District"
            />
          </div>

          {/* Paye */}
          <div className="col-span-1">
            <label className="block font-medium mb-2">Paye</label>
            <TextInput
              name="paye"
              value={formData.paye}
              onChange={handleChange}
              placeholder="Paye"
            />
          </div>
        </div>
      
        {/* Emergency Contact */}
        <div>
          <label className="block font-medium mb-2">
            Emergency Contact Information
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">
                Name of contact person
              </label>
              <TextInput
                name="emergencyName"
                value={formData.emergencyName}
                onChange={handleChange}
                placeholder="Name"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Phone number</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-sky-200 bg-gray-50 text-gray-500">
                  +224
                </span>
                <TextInput
                  name="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={handleChange}
                  placeholder="xxxx xxx-xxx"
                  className="flex-1 rounded-l-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 pt-4">
          <Button onClick={handleCancel} type="button" variant="secondary">
            Cancel
          </Button>

          <Button onClick={handleSubmit} type="submit" variant="primary">
            Continue
          </Button>
        </div>
      </form>
    </div>
  );
}
