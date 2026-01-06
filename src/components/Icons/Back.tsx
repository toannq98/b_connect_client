import React from "react";

export type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  title?: string;
};

const BackIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ size = 20, color = "currentColor", title, className, ...rest }, ref) => {
    const ariaProps = title
      ? { role: "img", "aria-label": title }
      : { "aria-hidden": true };

    return (
      <svg
        ref={ref}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={color}
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        {...ariaProps}
        {...rest}
      >
        {title ? <title>{title}</title> : null}
        <g>
          <path d="M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2H7.414z" />
        </g>
      </svg>
    );
  }
);

BackIcon.displayName = "BackIcon";

export default BackIcon;
