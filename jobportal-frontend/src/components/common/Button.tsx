import React from "react";

export default function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded transition disabled:opacity-50"
      {...props}
    >
      {children}
    </button>
  );
}
