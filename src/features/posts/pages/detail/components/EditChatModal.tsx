import Modal, { type ModalProps } from "@/components/Modal";
import { useState } from "react";

interface EditModalProps extends ModalProps {
  handleSave?: (groupName: string) => void;
}
const EditChatModal: React.FC<EditModalProps> = ({
  isOpen,
  onClose,
  handleSave,
}) => {
  const [groupName, setGroupName] = useState<string>("");
  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Edit group">
        <div className="bg-white font-sans">
          {/* Group Name */}
          <div className="mb-8">
            <label
              htmlFor="groupName"
              className="block text-[14px] font-medium text-gray-700 mb-2"
            >
              Group Name
            </label>
            <input
              id="groupName"
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder=""
              className="w-full border border-border-filed rounded-full px-4 py-2.5 text-[15px] outline-none focus:border-primary transition"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="text-[15px] font-medium text-gray-700 hover:bg-gray-200 rounded-full px-6 py-2"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => handleSave?.(groupName.trim())}
              disabled={!groupName.trim()}
              className={`text-[15px] font-medium rounded-full px-6 py-2 transition-all
            ${
              groupName.trim()
                ? "bg-[#1DA1F2] text-white hover:bg-[#1990e6]"
                : "bg-[#A8D8FF] text-white cursor-not-allowed"
            }`}
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
export default EditChatModal;
