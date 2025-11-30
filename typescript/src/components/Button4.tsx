import React from "react";

// interface ButtonProp{

// } mostly for objects

type ButtonProps = {
  children: React.ReactNode;
};




export default function Button4({ children }: ButtonProps) {
  return <div>{children}</div>;
}
