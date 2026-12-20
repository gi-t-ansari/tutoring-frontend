import React from "react";

const CircularProgress = () => {
  return (
    <div className="h-20 w-20 rounded-full p-2 absolute left-1/2 top-1/2 -translate-1/2 animate-spin bg-[conic-gradient(from_0deg,#ff6255_0%,#ff6255_75%,transparent_75%,transparent_100%)]">
      <div className="bg-white w-full h-full rounded-full"></div>
    </div>
  );
};

export default CircularProgress;
