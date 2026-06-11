import React from 'react';
import { HiArrowsUpDown } from 'react-icons/hi2';
import { HiMenuAlt2 } from 'react-icons/hi';
import ContactItem from './ContactItem';

const ContactList = ({ contacts = [], selectedContact, setSelectedContact, onMenuClick }) => {
  return (
    <div className="w-full lg:w-[360px] h-screen flex flex-col bg-background-light dark:bg-[#001731] select-none text-text-primary-light dark:text-white font-sans">

      {/* Header Bar */}
      <div className="pl-6 pr-5 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-1 text-text-secondary-light dark:text-[#5b7ea5] hover:text-accent dark:hover:text-white transition-colors"
          >
            <HiMenuAlt2 size={22} />
          </button>
          <h2 className="text-[14px] font-medium text-text-primary-light dark:text-[#e2f0ff]">
            All Contacts
          </h2>
        </div>
        <button className="text-text-secondary-light dark:text-[#8dafd6] hover:text-accent dark:hover:text-white transition-colors p-1">
          <HiArrowsUpDown size={16} />
        </button>
      </div>

      {/* Scrollable Contact Feed Wrapper */}
      {/* Reverted to overflow-y-auto so native scrolling works perfectly */}
      <div className="flex-1 overflow-y-auto px-1.5 pb-6 scrollbar-conditional">
        <div className="flex flex-col gap-[2px]">
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              isActive={selectedContact?.id === contact.id}
              onClick={() => setSelectedContact && setSelectedContact(contact)}
            />
          ))}

          {contacts.length === 0 && (
            <div className="p-8 text-center text-[13.5px] text-text-secondary-light dark:text-[#5b7ea5]">
              No contacts found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactList;