import React from "react";

export default function Tag({ label }) {
  return (
    <span
      className="inline-block text-sm font-semibold text-myblue border border-blue-200 rounded-full cursor-pointer
      px-6 py-3 md:px-4 md:py-2   /* larger on mobile, smaller on desktop */
      hover:bg-myblue hover:text-white
      transition transform hover:scale-105 duration-300 ease-in-out
      max-w-full break-words md:whitespace-nowrap text-center"
    >
      {label}
    </span>
  );
}
