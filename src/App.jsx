import React, { useState, useMemo } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import SidebarIcons from './components/SidebarIcons';
import ContactsMenu from './components/ContactsMenu';
import SearchBar  from './components/SearchBar';
import ContactList from './components/ContactList';
import ContactDetails from './components/ContactDetails';
import RightSidebar from './components/RightSidebar';
import BottomNav from './components/BottomNav';
import { contacts as initialContacts } from './data/contacts';

function AppContent() {
  const [contacts] = useState(initialContacts);
  const [selectedContact, setSelectedContact] = useState(null);
  const [activeMenu, setActiveMenu] = useState('All Contacts');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [drawerType, setDrawerType] = useState('main'); // 'main' for Linear Admin, 'sub' for Contacts Menu
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = useMemo(() => {
    let result = contacts.filter(contact =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return result;
  }, [contacts, searchQuery]);

  const openDrawer = (type) => {
    setDrawerType(type);
    setIsSidebarOpen(true);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark flex-col lg:flex-row">

      <div className="flex grow flex-row overflow-hidden relative">
        {/* Left Icon Sidebar - Always on desktop */}
        <SidebarIcons />

        <div className="flex-1 flex flex-col min-w-0 h-full relative">
          {/* Top Header */}
          <SearchBar
            onMenuClick={() => openDrawer('main')}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          <div className="flex flex-1 overflow-hidden relative">
            {/* MOBILE DRAWER: Dynamic Content */}
            <div className={`
              fixed inset-0 z-[100] transition-transform duration-300 lg:hidden
              ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
              {/* Backdrop */}
              <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setIsSidebarOpen(false)}
              />
              {/* Drawer Content */}
              <div className="relative w-[280px] h-full shadow-2xl bg-sidebar-light dark:bg-sidebar-dark overflow-y-auto">
                {drawerType === 'main' ? (
                  <SidebarIcons forceExpand={true} />
                ) : (
                  <ContactsMenu activeMenu={activeMenu} setActiveMenu={(menu) => {
                    setActiveMenu(menu);
                    setIsSidebarOpen(false);
                  }} />
                )}
              </div>
            </div>

            {/* Contacts Navigation Sidebar - Desktop only Sub-menu */}
            <div className="hidden lg:block h-full">
              <ContactsMenu activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
            </div>

            {/* Main Content: List & Details */}
            <div className="flex flex-1 overflow-hidden h-full">
              {/* List View */}
              <div className={`${selectedContact ? 'hidden lg:flex' : 'flex'} flex-1 lg:flex-none border-r border-border-light dark:border-border-dark`}>
                <ContactList
                  contacts={filteredContacts}
                  selectedContact={selectedContact}
                  setSelectedContact={setSelectedContact}
                  onMenuClick={() => openDrawer('sub')}
                />
              </div>

              {/* Details View */}
              <div className={`${selectedContact ? 'flex' : 'hidden lg:flex'} flex-1`}>
                <ContactDetails
                  contact={selectedContact}
                  activeMenu={activeMenu}
                  onBack={() => setSelectedContact(null)}
                />
              </div>
            </div>
          </div>

          {/* Bottom Nav for mobile */}
          <BottomNav onMenuClick={() => openDrawer('main')} />
        </div>

        {/* Right Icon Sidebar - Desktop only */}
        <div className="hidden xl:block">
          <RightSidebar />
        </div>
      </div>

    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
