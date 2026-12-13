import React from "react";

const ConfirmationPopup = ({ isOpen, onCancel, onConfirm }) => {
  return (
    <div
      className={`${isOpen ? "block" : "hidden"} fixed w-screen h-screen left-0 top-0 bg-[#00000066] flex justify-center items-center z-10`}
    >
      <div className="w-1/4 bg-white p-4 rounded-xl">
        <h2 className="text-center text-2xl font-semibold mb-2">Delete Task</h2>
        <p className="text-center text-sm text-gray-700 mb-2">
          Are you sure? You want to delete this task.
        </p>

        <div className="w-full flex gap-2 mt-4">
          <button
            onClick={onCancel}
            className="flex-1 py-1 font-semibold border border-gray-700 rounded-md cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-1 font-semibold border border-[#5825fb] rounded-md cursor-pointer bg-[#5825fb] text-white"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPopup;
