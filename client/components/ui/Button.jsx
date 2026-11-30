import React from "react";
import Link from "next/link";

const VARIANT_CLASSES = {
  primary: "bg-orange-500 hover:bg-orange-600 text-white border border-orange-500",
  green: "bg-accent-green hover:opacity-90 text-foreground border border-foreground",
  dark: "bg-foreground hover:bg-foreground/90 text-background border border-foreground",
  outline: "bg-transparent hover:bg-foreground/5 text-foreground border border-foreground",
  "outline-light": "bg-white/10 hover:bg-white/15 text-white border border-white/20",
};

const SIZE_CLASSES = {
  sm: "px-5 py-2.5",
  md: "px-7 py-3.5",
  lg: "px-8 py-4",
};

const Button = ({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  external = false,
  ...props
}) => {
  const baseClasses =
    "button-text inline-flex items-center justify-center gap-2 font-semibold cursor-pointer";
  const variantClasses = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClasses = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const combinedClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
          {...props}
        >
          {children}
        </Link>
      );
    }

    return (
      <Link href={href} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;
