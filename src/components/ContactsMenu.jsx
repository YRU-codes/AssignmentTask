import React from "react";
import {
  FiUser,
  FiHeart,
  FiClock,
  FiCopy,
  FiTrash2,
  FiFolder,
  FiDownload,
  FiUpload,
  FiPrinter,
} from "react-icons/fi";

const NavItem = ({ icon, label, isActive = false, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`group flex items-center gap-3 px-3 py-1.5 rounded-lg cursor-pointer transition-all duration-150 select-none
        ${isActive
          ? "bg-active-light dark:bg-[#09264c]/70 text-text-primary-light dark:text-[#ffffff] font-medium border-l-[3px] border-accent dark:border-[#0091ff] -ml-[3px] rounded-l-none"
          : "text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-[#ffffff] hover:bg-hover-light dark:hover:bg-white/5"
        }`}
    >
      <div
        className={`text-[16px] shrink-0 transition-colors ${isActive ? "text-accent dark:text-[#0091ff]" : "opacity-85"}`}
      >
        {icon}
      </div>
      <span className="text-[13.5px] tracking-wide whitespace-nowrap">
        {label}
      </span>
    </div>
  );
};

const ContactsMenu = ({ activeMenu = "All Contacts", setActiveMenu }) => {
  // Centralized configuration data to completely avoid repetitive JSX blocks
  const menuStructure = [
    {
      section: "My Contacts",
      items: [
        { label: "All Contacts", icon: <FiUser /> },
        { label: "Favorites", icon: <FiHeart /> },
        { label: "Frequently Contacted", icon: <FiClock /> },
        { label: "Duplicates", icon: <FiCopy /> },
        { label: "Deleted Contacts", icon: <FiTrash2 /> },
      ],
    },
    {
      section: "Groups",
      items: [
        {
          label: "Most Important",
          icon: <FiFolder className="text-[#10b981]" />,
        },
        { label: "Work", icon: <FiFolder className="text-[#f59e0b]" /> },
        { label: "Family", icon: <FiFolder className="text-[#3b82f6]" /> },
        { label: "Projects", icon: <FiFolder className="text-[#ef4444]" /> },
        {
          label: "Recent Leads",
          icon: <FiFolder className="text-[#ec4899]" />,
        },
      ],
    },
    {
      section: "Actions",
      items: [
        { label: "Import", icon: <FiDownload /> },
        { label: "Export", icon: <FiUpload /> },
        { label: "Print", icon: <FiPrinter /> },
      ],
    },
  ];

  return (
    <aside className="w-[240px] h-screen bg-sidebar-light dark:bg-gradient-to-b dark:from-[#062539] dark:to-[#021d3e] border-r border-border-light dark:border-[#082244]/40 flex flex-col select-none overflow-y-auto no-scrollbar py-2">
      <div className="px-2 flex-1 flex flex-col gap-3">
        {menuStructure.map((group) => (
          <div key={group.section}>
            {/* Section Header */}
            <h3 className="text-[12px] font-medium text-text-secondary-light dark:text-[#78a5da]  mb-4 mt-4 px-3 uppercase text-sm opacity-80">
              {group.section}
            </h3>

            {/* Section Navigation Items Links */}
            <div className="flex flex-col gap-[3px]">
              {group.items.map((item) => (
                <NavItem
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  isActive={activeMenu === item.label}
                  onClick={() => setActiveMenu && setActiveMenu(item.label)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default ContactsMenu;
