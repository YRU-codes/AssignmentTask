import React from 'react';
import { BsSortAlphaDown, BsList } from 'react-icons/bs';
import ContactItem from './ContactItem';

const ContactList = ({ contacts, selectedContact, setSelectedContact, onMenuClick }) => {
    return (
        <div className="w-full lg:w-[380px] border-r border-border-light dark:border-border-dark flex flex-col bg-background-light dark:bg-background-dark h-full">
            <div className="px-6 lg:px-8 py-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button onClick={onMenuClick} className="lg:hidden p-1 text-text-secondary-light dark:text-text-secondary-dark">
                        <BsList size={24} />
                    </button>
                    <h2 className="text-[18px] font-bold tracking-tight">All Contacts</h2>
                </div>
                <button className="p-2 text-text-secondary-light dark:text-text-secondary-dark hover:bg-active-light dark:hover:bg-active-dark rounded-lg transition-all">
                    <BsSortAlphaDown size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-20 lg:pb-4 custom-scrollbar">
                <div className="flex flex-col gap-2">
                    {contacts.map((contact) => (
                        <ContactItem
                            key={contact.id}
                            contact={contact}
                            isActive={selectedContact?.id === contact.id}
                            onClick={() => setSelectedContact(contact)}
                        />
                    ))}
                    {contacts.length === 0 && (
                        <div className="p-8 text-center text-text-secondary-light dark:text-text-secondary-dark">
                            No contacts found
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContactList;
