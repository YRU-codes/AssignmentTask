import React, { useState } from 'react';
import {
    BsGrid,
    BsGraphUp,
    BsBriefcase,
    BsEnvelope,
    BsPerson,
    BsFolder2Open,
    BsPersonLinesFill,
    BsCheck2Square,
    BsCalendar4Event,
    BsChatDots,
    BsChevronRight,
    BsBox
} from 'react-icons/bs';

const NavItem = ({ icon, label, isActive = false, hasChevron = false, isExpanded }) => {
    return (
        <div
            className={`flex items-center gap-4 px-4 py-3 rounded-lg cursor-pointer transition-all duration-300 ${isActive
                    ? 'bg-accent/10 text-accent font-semibold'
                    : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-active-light dark:hover:bg-active-dark'
                }`}
        >
            <div className="text-xl shrink-0">{icon}</div>
            <div className={`flex-1 transition-all duration-300 ${isExpanded ? 'opacity-100 max-w-[200px]' : 'opacity-0 max-w-0 overflow-hidden'}`}>
                <div className="flex items-center justify-between">
                    <span className="text-[14px] whitespace-nowrap">{label}</span>
                    {hasChevron && <BsChevronRight size={12} />}
                </div>
            </div>
        </div>
    );
};

const SidebarIcons = ({ forceExpand = false }) => {
    const [isHovered, setIsHovered] = useState(false);
    const effectivelyExpanded = forceExpand || isHovered;

    return (
        <div
            className={`relative h-screen shrink-0 z-50 ${forceExpand ? 'w-full' : 'w-[72px] hidden lg:block'}`}
            onMouseEnter={() => !forceExpand && setIsHovered(true)}
            onMouseLeave={() => !forceExpand && setIsHovered(false)}
        >
            <aside
                className={`${forceExpand ? 'relative w-full' : 'absolute top-0 left-0'} h-full bg-sidebar-light dark:bg-sidebar-dark border-r border-border-light dark:border-border-dark transition-all duration-300 flex flex-col shadow-2xl overflow-hidden ${effectivelyExpanded ? 'w-[280px]' : 'w-[72px]'
                    } ${forceExpand ? 'w-full' : ''}`}
            >
                {/* Logo Area */}
                <div className="h-[72px] flex items-center px-6 gap-3 shrink-0">
                    <div className="grid grid-cols-2 gap-1 shrink-0">
                        <div className="w-2 h-2 rounded-sm bg-emerald-400"></div>
                        <div className="w-2 h-2 rounded-sm bg-emerald-400"></div>
                        <div className="w-2 h-2 rounded-sm bg-emerald-400"></div>
                        <div className="w-2 h-2 rounded-sm bg-emerald-400"></div>
                    </div>
                    <span className={`text-[19px] font-bold text-emerald-400 tracking-tight transition-all duration-300 ${effectivelyExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                        Linear Admin
                    </span>
                </div>

                <div className="flex-1 overflow-y-auto px-3 custom-scrollbar overflow-x-hidden">
                    {/* Dashboards Section */}
                    <div className="mb-6 mt-4">
                        <h3 className={`text-[11px] font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest px-4 mb-2 transition-all duration-300 ${effectivelyExpanded ? 'opacity-50' : 'opacity-0'}`}>
                            Dashboards
                        </h3>
                        <div className="flex flex-col gap-1">
                            <NavItem icon={<BsGrid size={20} />} label="E-Commerce" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsBox size={20} />} label="CRM" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsGraphUp size={20} />} label="Analytics" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsBriefcase size={20} />} label="Project Management" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsEnvelope size={20} />} label="Email Marketing" isExpanded={effectivelyExpanded} />
                        </div>
                    </div>

                    {/* Application Views Section */}
                    <div className="mb-6">
                        <h3 className={`text-[11px] font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-widest px-4 mb-2 transition-all duration-300 ${effectivelyExpanded ? 'opacity-50' : 'opacity-0'}`}>
                            Application Views
                        </h3>
                        <div className="flex flex-col gap-1">
                            <NavItem icon={<BsPerson size={20} />} label="User" hasChevron={true} isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsFolder2Open size={20} />} label="File Manager" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsPersonLinesFill size={20} />} label="Contacts" isActive={true} isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsEnvelope size={20} />} label="Mail" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsChatDots size={20} />} label="Messages" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsCheck2Square size={20} />} label="Todo Lists" isExpanded={effectivelyExpanded} />
                            <NavItem icon={<BsCalendar4Event size={20} />} label="Calendar" isExpanded={effectivelyExpanded} />
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default SidebarIcons;
