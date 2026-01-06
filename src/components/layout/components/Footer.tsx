"use client";
import React from "react";

const Footer: React.FC = () => {
  const links = [
    { label: "About", href: "/about" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Ads info", href: "/ads-info" },
  ];

  return (
    <footer className="mt-auto w-full py-4">
      <div className="flex flex-wrap justify-start items-center text-[13px] text-[#536471] space-x-2">
        {links.map((link, index) => (
          <React.Fragment key={link.label}>
            <a
              href={link.href}
              className="hover:underline text-body text-[#536471] font-normal"
            >
              {link.label}
            </a>
            {index < links.length - 1 && (
              <span className="text-[#536471] text-[11px]">|</span>
            )}
          </React.Fragment>
        ))}

        <span className="text-[#536471] text-[11px]">|</span>
        <span>© 2025 NQT</span>
      </div>
    </footer>
  );
};

export default Footer;
