import React from 'react';
import {
    BsPeopleFill,
    BsStar,
    BsClockHistory,
    BsFiles,
    BsTrash,
    BsDownload,
    BsUpload,
    BsPrinter
} from 'react-icons/bs';

const NavItem = ({ icon, label, isActive = false, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`group flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 ${isActive
                    ? 'bg-accent text-white shadow-lg shadow-accent/20'
                    : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-active-light dark:hover:bg-active-dark'
                }`}
        >
            <div className="text-xl shrink-0">{icon}</div>
            <span className="text-[15px] font-semibold whitespace-nowrap">
                {label}
            </span>
        </div>
    );
};

const SectionHeader = ({ children }) => (
    <h3 className="text-[12px] font-bold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-[0.1em] mb-4 mt-8 px-2 opacity-60">
        {children}
    </h3>
);

const ContactsMenu = ({ activeMenu, setActiveMenu }) => {
    return (
        <aside className="w-[280px] bg-sidebar-light dark:bg-sidebar-dark border-r border-border-light dark:border-border-dark flex flex-col h-full lg:sticky lg:top-0">
            <div className="p-6 flex-1">

                {/* My Contacts Section */}
                <div>
                    <SectionHeader>My Contacts</SectionHeader>
                    <div className="flex flex-col gap-1.5">
                        <NavItem
                            icon={<BsPeopleFill size={18} />}
                            label="All Contacts"
                            isActive={activeMenu === 'All Contacts'}
                            onClick={() => setActiveMenu('All Contacts')}
                        />
                        <NavItem
                            icon={<BsStar size={18} />}
                            label="Favorites"
                            isActive={activeMenu === 'Favorites'}
                            onClick={() => setActiveMenu('Favorites')}
                        />
                        <NavItem
                            icon={<BsClockHistory size={18} />}
                            label="Frequently Contacted"
                            isActive={activeMenu === 'Frequently Contacted'}
                            onClick={() => setActiveMenu('Frequently Contacted')}
                        />
                        <NavItem
                            icon={<BsFiles size={18} />}
                            label="Duplicates"
                            isActive={activeMenu === 'Duplicates'}
                            onClick={() => setActiveMenu('Duplicates')}
                        />
                        <NavItem
                            icon={<BsTrash size={18} />}
                            label="Deleted Contacts"
                            isActive={activeMenu === 'Deleted Contacts'}
                            onClick={() => setActiveMenu('Deleted Contacts')}
                        />
                    </div>
                </div>

                {/* Groups Section */}
                <div>
                    <SectionHeader>Groups</SectionHeader>
                    <div className="flex flex-col gap-1.5">
                        <NavItem icon={<div className="w-5 h-5 rounded-lg bg-emerald-500/20 flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /></div>} label="Most Important" isActive={activeMenu === 'Most Important'} onClick={() => setActiveMenu('Most Important')} />
                        <NavItem icon={<div className="w-5 h-5 rounded-lg bg-orange-500/20 flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-orange-500" /></div>} label="Work" isActive={activeMenu === 'Work'} onClick={() => setActiveMenu('Work')} />
                        <NavItem icon={<div className="w-5 h-5 rounded-lg bg-sky-500/20 flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-sky-500" /></div>} label="Family" isActive={activeMenu === 'Family'} onClick={() => setActiveMenu('Family')} />
                        <NavItem icon={<div className="w-5 h-5 rounded-lg bg-rose-500/20 flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-rose-500" /></div>} label="Projects" isActive={activeMenu === 'Projects'} onClick={() => setActiveMenu('Projects')} />
                        <NavItem icon={<div className="w-5 h-5 rounded-lg bg-purple-500/20 flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-purple-500" /></div>} label="Recent Leads" isActive={activeMenu === 'Recent Leads'} onClick={() => setActiveMenu('Recent Leads')} />
                    </div>
                </div>

                {/* Actions Section */}
                <div>
                    <SectionHeader>Actions</SectionHeader>
                    <div className="flex flex-col gap-1.5">
                        <NavItem icon={<BsDownload size={18} />} label="Import" isActive={activeMenu === 'Import'} onClick={() => setActiveMenu('Import')} />
                        <NavItem icon={<BsUpload size={18} />} label="Export" isActive={activeMenu === 'Export'} onClick={() => setActiveMenu('Export')} />
                        <NavItem icon={<BsPrinter size={18} />} label="Print" isActive={activeMenu === 'Print'} onClick={() => setActiveMenu('Print')} />
                    </div>
                </div>

            </div>
        </aside>
    );
};

export default ContactsMenu;
