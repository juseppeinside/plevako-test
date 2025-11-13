import type React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

const Button = ({ children, onClick, type = "button" }: ButtonProps) => (
  <button className="button-text cursor-pointer rounded-lg bg-brand-deep-blue px-5 py-3 text-white" onClick={onClick} type={type}>
    {children}
  </button>
);

export default Button;
