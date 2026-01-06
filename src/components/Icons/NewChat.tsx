import React from "react";

export type NewChatIconProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  title?: string;
};

const NewChatIcon = React.forwardRef<SVGSVGElement, NewChatIconProps>(
  ({ size = "1em", title, ...props }, ref) => (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      ref={ref}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M9.99902 1.66666C14.6013 1.66666 18.3319 5.3974 18.332 9.99966H16.666C16.6659 6.31788 13.6808 3.33267 9.99902 3.33267C6.31721 3.33267 3.33216 6.31788 3.33203 9.99966C3.33203 11.103 3.59953 12.1417 4.07227 13.0563L4.20801 13.318L4.14844 13.6061L3.56445 16.4518L6.5127 15.901L6.78711 15.8493L7.03613 15.9743C7.92761 16.4173 8.93319 16.6667 9.99902 16.6667V18.3327C8.77249 18.3327 7.60716 18.0648 6.55664 17.5876L2.65234 18.319L1.43359 18.5465L1.68262 17.3317L2.45996 13.5456C1.95257 12.4684 1.66602 11.2668 1.66602 9.99966C1.66615 5.3974 5.39673 1.66666 9.99902 1.66666Z" />
      <rect x="11.666" y="14.1666" width="6.66667" height="1.66667" />
      <rect
        x="15.834"
        y="11.6666"
        width="6.66667"
        height="1.66667"
        transform="rotate(90 15.834 11.6666)"
      />
    </svg>
  )
);

NewChatIcon.displayName = "NewChatIcon";

export default NewChatIcon;
