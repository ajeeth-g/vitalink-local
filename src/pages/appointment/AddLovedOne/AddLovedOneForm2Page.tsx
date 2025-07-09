import React, { useState } from "react";
import { Upload, Trash2, Plus, FileText } from "lucide-react";
import { TextInput } from "../../../components/ui/TextInput";
import { ChipGroup } from "../../../components/ui/ChipGroup";

export default function AddLovedOneForm2Page() {
  const bloodGroups = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
  const yesNoOptions = ["Yes", "Non", "Not communicated"];
  const allergies = [
    "Animals",
    "Mosquitoes",
    "Termites",
    "leaf",
    "Cladosporium",
    "Penicillin",
    "Sulfonamides",
    "Rifampicin",
    "Aspirin",
    "Chloroquine",
    "Isoniazid",
    "Lidocaine",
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
    "DTP",
    "YFV",
    "PCV",
    "Flu",
  ];
  const socialFactors = ["Smoking", "Alcohol abuse", "Drug use"];

  const [formData, setFormData] = useState({
    bloodGroup: "",
    chronicInfection: "",
    artTherapy: "",
    file: null as File | null,
    treatment: "",
    familyHistory: "",
    allergyOther: "",
    vaccinationOther: "",
    pastSurgeries: "",
    socialOther: "",
    allergiesSelected: [] as string[],
    vaccinationsSelected: [] as string[],
    socialFactorsSelected: [] as string[],
  });

  const handleButtonSelect = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleMultiSelect = (field: keyof typeof formData, value: string) => {
    const selectedArray = formData[field] as string[];
    const updatedArray = selectedArray.includes(value)
      ? selectedArray.filter((v) => v !== value)
      : [...selectedArray, value];

    setFormData({ ...formData, [field]: updatedArray });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, file: e.target.files?.[0] || null });
  };

  const handleSubmit = () => {
    console.log("Form Data:", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <div className="p-2 min-h-screen space-y-6 text-sm text-slate-700">
      <div className="text-xs breadcrumbs text-slate-500">
        <ul className="flex gap-2">
          <li className="hover:underline">Home</li>
          <li>/</li>
          <li className="text-blue-600 font-medium">Appointment</li>
        </ul>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block font-medium mb-2">Medical Information:</label>

          {/* Blood Group */}
          <ChipGroup
            label="Blood group:"
            items={bloodGroups}
            selected={formData.bloodGroup}
            onToggle={(value) => handleButtonSelect("bloodGroup", value)}
          />

          {/* Chronic Infections */}
          <ChipGroup
            label="Chronic viral infections (including HIV)"
            items={yesNoOptions}
            selected={formData.chronicInfection}
            onToggle={(value) => handleButtonSelect("chronicInfection", value)}
          />

          {/* ART Therapy */}
          <ChipGroup
            label="Is taking antiretroviral therapy (ART)"
            items={yesNoOptions}
            selected={formData.artTherapy}
            onToggle={(value) => handleButtonSelect("artTherapy", value)}
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-slate-700 text-lg font-normal mb-2">
            Medical history
          </label>

          {/* Upload Button */}
          <label className="block border border-sky-200 bg-white rounded-lg text-center p-3 cursor-pointer hover:bg-sky-50 transition">
            <input type="file" className="hidden" onChange={handleFileChange} />
            <span className="text-blue-900 font-medium flex justify-center items-center gap-2">
              Upload a file or photo
              <Upload size={18} className="text-blue-900" />
            </span>
          </label>

          {/* File Preview Actions */}
          {formData.file && (
            <div className="mt-4 flex gap-3">
              {/* File Preview */}
              <div className="w-[100px] h-[100px] border border-sky-200 rounded-lg flex flex-col items-center justify-center text-center bg-white">
                <FileText size={24} className="text-blue-900" />
                <span className="text-[10px] mt-1 text-blue-900 truncate px-2">
                  {formData.file.name}
                </span>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => setFormData({ ...formData, file: null })}
                className="w-[100px] h-[100px] border border-sky-200 rounded-lg flex items-center justify-center bg-blue-50 hover:bg-red-100 transition"
              >
                <Trash2 size={22} className="text-blue-900" />
              </button>

              {/* Add More Placeholder */}
              <div className="w-[100px] h-[100px] border border-sky-200 rounded-lg flex items-center justify-center bg-sky-50 hover:bg-blue-100 transition">
                <Plus size={22} className="text-blue-900" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Text Inputs */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1">
            Treatment
          </label>
          <TextInput
            type="text"
            name="treatment"
            value={formData.treatment}
            onChange={handleChange}
            placeholder="Enter treatment"
          />
        </div>

        <div>
          <label className="block text-slate-700 text-sm font-medium mb-1">
            Family history of illness
          </label>

          <TextInput
            type="text"
            name="familyHistory"
            value={formData.familyHistory}
            onChange={handleChange}
            placeholder="Enter family history"
          />
        </div>
      </div>

      {/* Allergies */}
      <ChipGroup
        label="Allergies"
        items={allergies}
        selected={formData.allergiesSelected}
        onToggle={(value) => handleMultiSelect("allergiesSelected", value)}
        otherName="allergyOther"
        otherValue={formData.allergyOther}
        onOtherChange={handleChange}
        isMulti
      />

      {/* Vaccinations */}

      <ChipGroup
        label="Vaccinations"
        items={vaccinations}
        selected={formData.vaccinationsSelected}
        onToggle={(value) => handleMultiSelect("vaccinationsSelected", value)}
        otherName="vaccinationOther"
        otherValue={formData.vaccinationOther}
        onOtherChange={handleChange}
        isMulti
      />

      {/* Past Surgeries */}
      <div>
        <label className="block font-semibold mb-1">Past Surgeries</label>
        <TextInput
          type="text"
          name="pastSurgeries"
          value={formData.pastSurgeries}
          onChange={handleChange}
          placeholder="Enter past surgeries"
        />
      </div>

      {/* Social Factors */}
      <ChipGroup
        label="Social factors"
        items={socialFactors}
        selected={formData.socialFactorsSelected}
        onToggle={(value) => handleMultiSelect("socialFactorsSelected", value)}
        otherName="socialOther"
        otherValue={formData.socialOther}
        onOtherChange={handleChange}
        isMulti
      />

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          className="px-6 py-2 font-semibold bg-[#BFD4E9] rounded-md hover:bg-[#BFD4E8]"
        >
          Save
        </button>
      </div>
    </div>
  );
}
