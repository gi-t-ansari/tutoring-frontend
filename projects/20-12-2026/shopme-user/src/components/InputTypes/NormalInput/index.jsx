import React from "react";

const NormalInput = ({ id, label, type, placeholder, required }) => {
  return (
    <div className="w-full flex flex-col gap-1">
      <label htmlFor={id} className="text-base font-medium flex gap-0.5">
        <span>{label}</span>
        {required ? <span className="text-red-500">*</span> : null}
      </label>
      <input
        className="w-full px-3 py-2 bg-white rounded-lg border border-gray-200"
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
};

export default NormalInput;
