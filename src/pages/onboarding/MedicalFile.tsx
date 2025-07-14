import { useState } from "react";
import MedicalFileFormOne from "./MedicalFileFormOne";
import MedicalFileFormTwo from "./MedicalFileFormTwo";
import Button from "@/components/ui/Button";
import { useNavigate } from "react-router-dom";

export default function MedicalFile() {
    const navigate = useNavigate();

    const [step, setStep] = useState(1);

    const handleCancel = () => {
        navigate("/dashboard");
    }

    const handleBack = () => {
        setStep(1);
    }

    const handleContinue = () => {
        setStep(2);
    }

    const handleSave = () => {
        navigate("/dashboard");
    }

    return (
        <div className="flex bg-[#edf8f9] justify-center p-4">
            <div className="bg-white rounded-lg shadow-md p-8 h-full md:my-20 md:w-3/4">
                {step === 1 && <MedicalFileFormOne />}
                {step === 2 && <MedicalFileFormTwo />}

                {/* Buttons */}
                {step === 1 && <div className="flex justify-end gap-2 mt-8">
                    <Button type="button" variant="secondary" onClick={handleCancel}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary" onClick={handleContinue}>
                        Continue
                    </Button>
                </div>
                }
                {step === 2 && <div className="flex justify-end gap-2 mt-8">
                    <Button type="button" variant="secondary" onClick={handleBack}>
                        Back
                    </Button>
                    <Button type="submit" variant="primary" onClick={handleSave}>
                        Save
                    </Button>
                </div>
                }
            </div>
        </div>
    )
}