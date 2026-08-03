import React from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  onClick?: () => void;
  label?: string;
  value?: string;
  className?: string;
  link?: string;
  iconcolor?: string;
  iconSVG?: React.FC<{ className: string }>;
  buttoncolor?: string;
  buttonhovercolor?: string;
  type?: "button" | "submit" | "reset";
  elementType?: "input" | "button";
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  onClick,
  label,
  link,
  value,
  className,
  iconSVG: IconSVGComponent,
  buttoncolor,
  buttonhovercolor,
  type,
  elementType,
  disabled = false,
}) => {
  const commonProps = {
    onClick,
    type,
    disabled,
    className: `text-white drop-shadow-2xl border-none py-4 px-8 rounded-lg text-[1.6rem] transition-all duration-200 flex flex-row gap-4 justify-center items-center cursor-pointer ${buttoncolor} ${buttonhovercolor} max-lg:text-3xl max-lg:py-8 max-lg:px-16 max-lg:rounded-xl max-sm:text-[1.3rem] max-sm:py-3 max-sm:px-6 max-sm:rounded-lg
    shadow-xl hover:scale-100 hover:-translate-y-2 hover:drop-shadow-xl transition-all duration-200 ${className?.includes('!w-full') ? '' : 'w-max'} ${disabled ? 'opacity-70 cursor-not-allowed hover:scale-100 hover:translate-y-0' : ''} ${className || ''}`,
  };

  if (elementType === "input") {
    return <input {...commonProps} value={value}></input>;
  } else {
    // If there's no link, render just a button
    if (!link) {
      return (
        <button {...commonProps}>
          {IconSVGComponent ? (
            <IconSVGComponent className={"w-max h-10"} />
          ) : (
            <img
              src={buttoncolor || ""}
              alt={`${label}-icon`}
              className={`bg-[${buttoncolor || ""}] w-16 `}
            />
          )}
          {label}
        </button>
      );
    }
    
    // If we have a link, use it for navigation (even if onClick is also provided)
    // For external links, we'll use an anchor tag instead of Link
    const isExternalLink = link.startsWith('http') || link.startsWith('mailto:');
    
    if (isExternalLink) {
      // Create a new props object without the onClick handler to avoid duplicate calls
      const { onClick: _, ...buttonPropsWithoutOnClick } = commonProps;
      
      return (
        <a 
          href={link} 
          className="no-underline" 
          target="_blank" 
          rel="noopener noreferrer"
          onClick={() => {
            // If onClick is provided, call it before navigation
            if (onClick) {
              onClick();
            }
          }}
        >
          <button {...buttonPropsWithoutOnClick}>
            {IconSVGComponent ? (
              <IconSVGComponent className={"w-max h-10"} />
            ) : (
              <img
                src={buttoncolor || ""}
                alt={`${label}-icon`}
                className={`bg-[${buttoncolor || ""}] w-16 `}
              />
            )}
            {label}
          </button>
        </a>
      );
    }
    
    // For internal links, use Link from react-router-dom
    // Create a new props object without the onClick handler to avoid duplicate calls
    const { onClick: _, ...buttonPropsWithoutOnClick } = commonProps;
    
    return (
      <Link 
        to={link} 
        className="no-underline"
        onClick={() => {
          // If onClick is provided, call it before navigation
          if (onClick) {
            onClick();
          }
        }}
      >
        <button {...buttonPropsWithoutOnClick}>
          {IconSVGComponent ? (
            <IconSVGComponent className={"w-max h-10"} />
          ) : (
            <img
              src={buttoncolor || ""}
              alt={`${label}-icon`}
              className={`bg-[${buttoncolor || ""}] w-16 `}
            />
          )}
          {label}
        </button>
      </Link>
    );
  }
};

export default Button;
