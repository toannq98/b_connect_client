import React from "react";

type IconProps = React.SVGProps<SVGSVGElement> & {
  /** Text for accessibility. If provided, aria-hidden will be false and a <title> will be rendered */
  title?: string;
  /** size in px or any valid CSS size (default "1em") */
  size?: string | number;
};

const ArrowUpIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ title, size = "1em", className, ...props }, ref) => {
    const ariaHidden = title ? undefined : true;
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        role={title ? "img" : "presentation"}
        aria-hidden={ariaHidden}
        className={className}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        <path d="M12 3.59l7.457 7.45-1.414 1.42L13 7.41V21h-2V7.41l-5.043 5.05-1.414-1.42L12 3.59z" />
      </svg>
    );
  }
);

ArrowUpIcon.displayName = "ArrowUpIcon";

export default React.memo(ArrowUpIcon);
