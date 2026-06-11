import React, { useState } from "react";
import {
  FiChevronRight,
  FiShoppingBag,
  FiGlobe,
  FiMail,
  FiMessageSquare,
  FiCalendar,
  FiFileText,
} from "react-icons/fi";
import {
  HiOutlineIdentification,
  HiOutlineChartBar,
  HiOutlineUser,
  HiOutlineFolder,
  HiOutlineCheckCircle,
  HiOutlineCreditCard,
  HiOutlineSquaresPlus,
} from "react-icons/hi2";

// Safe fallbacks for cross-version compatibility
const AtIcon = ({ size = 18 }) => (
  <svg
    stroke="currentColor"
    fill="none"
    strokeWidth="2"
    viewBox="0 0 24 24"
    strokeLinecap="round"
    strokeLinejoin="round"
    height={size}
    width={size}
  >
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path>
  </svg>
);

const TextIcon = ({ size = 16 }) => (
  <svg
    stroke="currentColor"
    fill="none"
    strokeWidth="2"
    viewBox="0 0 24 24"
    strokeLinecap="round"
    strokeLinejoin="round"
    height={size}
    width={size}
  >
    <polyline points="4 7 4 4 20 4 20 7"></polyline>
    <line x1="9" y1="20" x2="15" y2="20"></line>
    <line x1="12" y1="4" x2="12" y2="20"></line>
  </svg>
);

const SidebarIcons = () => {
  const [activeIndex, setActiveIndex] = useState(10);
  const [isHovered, setIsHovered] = useState(false);

  const sidebarItems = [
    { type: "logo" },
    { type: "header", label: "Dashboards" },
    {
      type: "icon",
      icon: <FiShoppingBag size={17} />,
      label: "E-Commerce",
      id: 1,
    },
    {
      type: "icon",
      icon: <HiOutlineIdentification size={18} />,
      label: "CRM",
      id: 2,
    },
    { type: "icon", icon: <FiGlobe size={17} />, label: "Analytics", id: 3 },
    {
      type: "icon",
      icon: <HiOutlineChartBar size={18} />,
      label: "Project Management",
      id: 4,
    },
    {
      type: "icon",
      icon: <AtIcon size={17} />,
      label: "Email Marketing",
      id: 5,
    },

    { type: "header", label: "Application Views" },
    {
      type: "icon",
      icon: <HiOutlineUser size={18} />,
      label: "User",
      hasChevron: true,
      id: 6,
    },
    {
      type: "icon",
      icon: <HiOutlineFolder size={18} />,
      label: "File Manager",
      id: 7,
    },
    {
      type: "icon",
      icon: <HiOutlineIdentification size={18} />,
      label: "Contacts",
      id: 8,
    },
    { type: "icon", icon: <FiMail size={17} />, label: "Mail", id: 9 },
    {
      type: "icon",
      icon: <FiMessageSquare size={17} />,
      label: "Messages",
      id: 10,
    },
    {
      type: "icon",
      icon: <HiOutlineCheckCircle size={18} />,
      label: "Todo Lists",
      id: 11,
    },
    { type: "icon", icon: <FiCalendar size={17} />, label: "Calendar", id: 12 },

    { type: "header", label: "Miscellaneous" },
    {
      type: "icon",
      icon: <HiOutlineCreditCard size={18} />,
      label: "Sample Pages",
      hasChevron: true,
      id: 13,
    },
    {
      type: "icon",
      icon: <TextIcon size={16} />,
      label: "Content",
      hasChevron: true,
      id: 14,
    },
    { type: "icon", icon: <FiFileText size={17} />, label: "Forms", id: 15 },
    {
      type: "icon",
      icon: <HiOutlineSquaresPlus size={18} />,
      label: "Components",
      id: 16,
    },
  ];

  return (
    <div className="w-[60px] h-screen shrink-0 relative z-50">
      <aside
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        /* 1. Swapped 'overflow-y-auto' out for dynamic conditional scrolling toggles.
          2. Added your 'scrollbar-conditional' utility so the sidebar rules remain beautifully hidden unless scrolling.
        */
        className={`absolute top-0 left-0 h-screen border-r border-border-light dark:border-[#08254c]/60 flex flex-col py-5 select-none justify-start gap-[8px] shadow-lg dark:shadow-[15px_0_35px_rgba(0,0,0,0.4)] scrollbar-conditional
          
          /* Frosted Blur Effect Mix */
          bg-sidebar-light dark:bg-gradient-to-b dark:from-[#011226]/85 dark:to-[#0f2f57]/85 backdrop-blur-sm
          
          transition-all duration-[350ms] cubic-bezier(0.2, 0.8, 0.2, 1)
          ${isHovered
            ? "w-[240px] px-4 overflow-y-auto"
            : "w-[60px] items-center px-0 overflow-y-hidden"
          }`}
      >
        {sidebarItems.map((item, index) => {
          // 1. Branding Header
          if (item.type === "logo") {
            return (
              <div
                key="logo"
                className={`flex items-center gap-3 mb-4 px-2.5 shrink-0 ${!isHovered && "justify-center w-full"}`}
              >
                <div className="grid grid-cols-3 gap-[4px] p-0.5 shrink-0">
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#0066cc]"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#0055b3]"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#10b981]"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#0066cc]"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-transparent"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#10b981]"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#10b981]"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#10b981]"></div>
                  <div className="w-[3.5px] h-[3.5px] rounded-full bg-[#10b981]"></div>
                </div>
                <span
                  className={`text-[15px] font-bold text-[#10b981] tracking-wide transition-opacity duration-[200ms] delay-70 whitespace-nowrap ${isHovered ? "opacity-100" : "opacity-0 hidden"}`}
                >
                  Linear Admin
                </span>
              </div>
            );
          }

          // 2. Structural Category Headers
          if (item.type === "header") {
            return isHovered ? (
              <h3
                key={`header-${index}`}
                className="text-[10px] font-medium text-text-secondary-light dark:text-[#446d9f] px-2.5 mt-3 mb-0.5 transition-opacity duration-[200ms] shrink-0"
              >
                {item.label}
              </h3>
            ) : (
              <div
                key={`divider-${index}`}
                className="flex gap-[2.5px] py-1 text-text-secondary-light dark:text-[#1c3f6b] tracking-widest font-bold text-[7px] my-0.5 select-none opacity-60 shrink-0"
              >
                &bull;&bull;&bull;
              </div>
            );
          }

          // 3. Navigation Links
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id || `nav-${index}`}
              onClick={() => setActiveIndex(index)}
              className={`h-[36px] flex items-center rounded-lg transition-all duration-[200ms] ease-out relative group shrink-0
                ${isHovered ? "w-full px-2.5 justify-between" : "w-9 justify-center"}
                ${isActive
                  ? "text-accent dark:text-[#0091ff] font-medium bg-active-light dark:bg-[#0091ff]/10 border border-border-light dark:border-[#0091ff]/20"
                  : "text-text-secondary-light dark:text-text-secondary-dark hover:text-accent dark:hover:text-white hover:bg-hover-light dark:hover:bg-white/5"
                }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`shrink-0 flex items-center justify-center transition-colors duration-200 ${isActive ? "text-accent dark:text-[#0091ff]" : "text-text-secondary-light dark:text-text-secondary-dark"}`}
                >
                  {item.icon}
                </div>
                <span
                  className={`text-[13px] tracking-wide transition-opacity duration-[200ms] whitespace-nowrap truncate ${isHovered ? "opacity-100" : "opacity-0 hidden"}`}
                >
                  {item.label}
                </span>
              </div>

              {item.hasChevron && isHovered && (
                <FiChevronRight
                  size={12}
                  className="text-[#446d9f]/80 shrink-0 ml-1"
                />
              )}
            </button>
          );
        })}
      </aside>
    </div>
  );
};

export default SidebarIcons;
