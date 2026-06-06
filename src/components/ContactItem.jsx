import React from 'react';

const ContactItem = ({ contact, isActive, onClick }) => {
    return (
        <div
            onClick={onClick}
            className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-300 relative group ${isActive
                    ? 'bg-active-light dark:bg-active-dark'
                    : 'hover:bg-active-light/50 dark:hover:bg-active-dark/50'
                }`}
        >
            {/* Active Indicator Line */}
            {isActive && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-accent rounded-r-full" />
            )}

            <div className="relative">
                {contact.avatar ? (
                    <img
                        src={contact.avatar}
                        alt={contact.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-transparent group-hover:border-accent/30 transition-all"
                    />
                ) : (
                    <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
                        {contact.initials}
                    </div>
                )}
            </div>

            <div className="flex-1 min-w-0">
                <h4 className={`text-[15px] font-semibold truncate ${isActive ? 'text-text-primary-light dark:text-text-primary-dark' : 'text-text-primary-light dark:text-text-primary-dark opacity-90'}`}>
                    {contact.name}
                </h4>
                <p className="text-[13px] text-text-secondary-light dark:text-text-secondary-dark truncate">
                    {contact.email}
                </p>
            </div>
        </div>
    );
};

export default ContactItem;
