import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  target?: "_blank";
  rel?: "noopener noreferrer";
  disabled?: boolean;
};

/**
 * Simple reusable button that matches the `.btn` and optional `.glow` styles
 * from the reference HTML. If `href` is provided the button renders as an
 * anchor; otherwise it renders a `<button>` element.
 */
const Button: React.FC<ButtonProps> = ({
  children,
  href,
  onClick,
  className = "",
  type = "button",
  target,
  rel,
  disabled,
}) => {
  const base = "btn"; // base class from reference
  const classes = `${base} ${className}`.trim();

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      className={classes}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
