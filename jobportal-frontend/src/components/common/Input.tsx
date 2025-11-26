import React from "react";
export default function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="w-full px-3 py-2 border border-slate-300 rounded mb-2 focus:outline-none focus:ring-1 focus:ring-indigo-400"
      {...props}
    />
  );
}
