// components/ui/ConfirmModal.tsx
import React from "react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Yes",
  cancelText = "No",
}: ConfirmModalProps) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-50" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div
          className="bg-white rounded-4xl shadow-lg w-full max-w-md p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-xl font-medium text-[#14235C] mb-4">{title}</h3>
          <h6 className="text-sm text-[#93AFA8]">{description}</h6>
          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={onClose}
              className="text-[#14235C] font-medium text-lg border-2 border-[#8fb0d7] hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-full transition-all duration-300"
            >
              {confirmText}
            </button>
            <button
              onClick={onConfirm}
              className="bg-[#8fb0d7] text-white font-medium text-lg border-2 border-[#8fb0d7] hover:shadow-lg flex items-center justify-center gap-1 cursor-pointer px-8 py-2 rounded-full transition-all duration-300"
            >
              {cancelText}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};