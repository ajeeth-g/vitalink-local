// pages/MedicalFileCreatePage2.tsx
import React, { useState } from "react";
import { Upload, Trash2, Plus, FileText } from "lucide-react";
import { ChipGroup } from "@/components/widgets/ChipGroup";
import { TextInput } from "@/components/widgets/TextInput";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default function MedicalFileCreatePage2() {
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
console.log(formData)
  const handleSingleSelect = (field: keyof typeof formData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleMultiSelect = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => {
      const current = prev[field] as string[];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];

      return { ...prev, [field]: updated };
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, file: e.target.files?.[0] || null });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Form submitted! Check console for data.");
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
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h6 className="text-xs text-slate-700 mb-2">Medical Information:</h6>
          <div className="space-y-4">
            <ChipGroup
              label="Blood group:"
              items={bloodGroups}
              selected={formData.bloodGroup}
              onSelect={(value) => handleSingleSelect("bloodGroup", value)}
            />

            <ChipGroup
              label="Chronic viral infections (including HIV)"
              items={yesNoOptions}
              selected={formData.chronicInfection}
              onSelect={(value) =>
                handleSingleSelect("chronicInfection", value)
              }
            />

            <ChipGroup
              label="Is taking antiretroviral therapy (ART)"
              items={yesNoOptions}
              selected={formData.artTherapy}
              onSelect={(value) => handleSingleSelect("artTherapy", value)}
            />
          </div>
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-slate-700 text-lg font-normal mb-2">
            Medical history
          </label>

          <label className="block border border-sky-200 bg-white rounded-lg text-center p-3 cursor-pointer hover:bg-sky-50 transition">
            <input
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept=".pdf,.jpg,.png,.doc,.docx"
            />
            <span className="text-blue-900 font-medium flex justify-center items-center truncate gap-2">
              Upload a file or photo
              <Upload size={18} className="text-blue-900" />
            </span>
          </label>

          {formData.file && (
            <div className="mt-4 flex gap-3">
              <div className="w-[100px] h-[100px] border border-sky-200 rounded-lg flex flex-col items-center justify-center text-center bg-white">
                <FileText size={24} className="text-blue-900" />
                <span className="text-[10px] mt-1 text-blue-900 truncate px-2">
                  {formData.file.name}
                </span>
              </div>

              <button
                onClick={() => setFormData({ ...formData, file: null })}
                className="w-[100px] h-[100px] hover:cursor-pointer border border-sky-200 rounded-lg flex items-center justify-center bg-blue-50 hover:bg-red-100 transition"
              >
                <Trash2 size={22} className="text-blue-900" />
              </button>

              <div className="w-[100px] h-[100px] hover:cursor-pointer border border-sky-200 rounded-lg flex items-center justify-center bg-sky-50 hover:bg-blue-100 transition">
                <Plus size={22} className="text-blue-900" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <TextInput
          label="Treatment"
          name="treatment"
          value={formData.treatment}
          onChange={handleChange}
          placeholder="Enter treatment"
        />

        <TextInput
          label="Family history of illness"
          name="familyHistory"
          value={formData.familyHistory}
          onChange={handleChange}
          placeholder="Enter family history"
        />
      </div>

      <ChipGroup
        label="Allergies"
        items={allergies}
        selected={formData.allergiesSelected}
        onSelect={(value) => handleMultiSelect("allergiesSelected", value)}
        otherName="allergyOther"
        otherValue={formData.allergyOther}
        onOtherChange={handleChange}
        allowOther
      />

      <ChipGroup
        label="Vaccinations"
        items={vaccinations}
        selected={formData.vaccinationsSelected}
        onSelect={(value) => handleMultiSelect("vaccinationsSelected", value)}
        otherName="vaccinationOther"
        otherValue={formData.vaccinationOther}
        onOtherChange={handleChange}
        allowOther
      />

      <TextInput
        label="Past Surgeries"
        name="pastSurgeries"
        value={formData.pastSurgeries}
        onChange={handleChange}
        placeholder="Enter past surgeries"
      />

      <ChipGroup
        label="Social factors"
        items={socialFactors}
        selected={formData.socialFactorsSelected}
        onSelect={(value) => handleMultiSelect("socialFactorsSelected", value)}
        otherName="socialOther"
        otherValue={formData.socialOther}
        onOtherChange={handleChange}
        allowOther
      />

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          className="px-6 py-2 font-semibold bg-[#BFD4E9] rounded-md hover:bg-[#a0b8d1] transition"
        >
          Save
        </button>
      </div>
    </div>
  );
}
