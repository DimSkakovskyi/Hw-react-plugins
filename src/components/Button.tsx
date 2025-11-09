import React from "react";

type Props = React.PropsWithChildren<{
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}>;

export default function Button({ children, onClick, type = "button", disabled }: Props) {
  return (
    <button type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
