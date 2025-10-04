import React from "react";

const Button = ({ text, path }) => {
  return (
    <button
      className="px-8 py-3 rounded-full bg-secondary text-primary font-semibold shadow-md hover:bg-secondary hover:scale-105 transition-all duration-300 pointer-events-auto"
      onClick={() => {
        path;
      }}
    >
      {text}
    </button>
  );
};

export default Button;
