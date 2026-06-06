import React from 'react';
import {
    BsPencilSquare,
    BsTrash,
    BsPhone,
    BsTelephone,
    BsEnvelope,
    BsChatDots,
    BsClipboard,
    BsGeoAlt,
    BsSticky,
    BsArrowLeft
} from 'react-icons/bs';

const DetailRow = ({ icon, label, value }) => {
    return (
        <div className="flex items-center gap-6 py-5 border-b border-border-light dark:border-border-dark last:border-0 group">
            <div className="w-10 h-10 rounded-lg bg-active-light dark:bg-active-dark flex items-center justify-center text-accent shrink-0 shadow-inner">
                {React.cloneElement(icon, { size: 20 })}
            </div>

            <div className="flex-1">
                <p className="text-[13px] text-accent font-medium mb-0.5">
                    {label}
                </p>
                <p className="text-[16px] font-semibold text-text-primary-light dark:text-text-primary-dark">
                    {value || 'Not provided'}
                </p>
            </div>

            <button className="p-2 opacity-40 group-hover:opacity-100 transition-opacity text-text-secondary-light dark:text-text-secondary-dark hover:text-accent">
                <BsClipboard size={18} />
            </button>
        </div>
    );
};

const ContactDetails = ({ contact, activeMenu, onBack }) => {
    // If no contact is selected, show a generic profile placeholder for the category
    if (!contact) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center bg-background-light dark:bg-background-dark p-8">
                <div className="w-40 h-40 rounded-full flex items-center justify-center bg-active-light dark:bg-active-dark overflow-hidden shadow-2xl mb-8 animate-in fade-in zoom-in duration-500">
                    <img
                        src={`https://i.pravatar.cc/300?u=${activeMenu}`}
                        alt={activeMenu}
                        className="w-full h-full object-cover opacity-50 grayscale"
                    />
                </div>
                <h2 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2">{activeMenu}</h2>
                <p className="text-text-secondary-light dark:text-text-secondary-dark font-medium font-inter">
                    Select a contact from {activeMenu} to view details.
                </p>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark custom-scrollbar animate-in fade-in duration-300">
            {/* Top Actions Area */}
            <div className="flex items-center justify-between p-6 sm:p-8 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm z-20">
                <button
                    onClick={onBack}
                    className="lg:hidden flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark hover:text-accent font-medium transition-colors"
                >
                    <BsArrowLeft size={24} />
                    <span>Back</span>
                </button>

                <div className="flex items-center gap-4 ml-auto">
                    <button className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark transition-colors text-[14px] font-medium">
                        <BsPencilSquare size={18} />
                        <span className="hidden sm:inline">Update</span>
                    </button>
                    <button className="flex items-center gap-2 text-text-secondary-light dark:text-text-secondary-dark hover:text-red-500 transition-colors text-[14px] font-medium">
                        <BsTrash size={18} />
                        <span className="hidden sm:inline">Delete</span>
                    </button>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 sm:px-8 pb-32 lg:pb-12 text-center sm:text-left">
                {/* Profile Section */}
                <div className="flex flex-col items-center mb-12">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-border-light dark:border-border-dark shadow-2xl mb-6 flex items-center justify-center bg-active-light dark:bg-active-dark">
                        {contact.avatar && !contact.avatar.includes('pravatar') ? (
                            <img
                                src={contact.avatar}
                                alt={contact.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <img
                                src={`https://i.pravatar.cc/300?u=${contact.id}`}
                                alt={contact.name}
                                className="w-full h-full object-cover"
                            />
                        )}
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-text-primary-light dark:text-text-primary-dark mb-1 tracking-tight font-inter">{contact.name}</h1>
                    <p className="text-accent font-medium text-[14px] sm:text-[15px] font-inter">
                        {contact.jobTitle}
                    </p>
                </div>

                {/* Details Card */}
                <div className="bg-card-light dark:bg-card-dark rounded-[24px] p-6 sm:p-10 shadow-2xl border border-border-light dark:border-border-dark text-left">
                    <div className="flex flex-col">
                        <DetailRow icon={<BsPhone />} label="Mobile Phone" value={contact.phone} />
                        <DetailRow icon={<BsTelephone />} label="Home Phone" value={contact.homePhone} />
                        <DetailRow icon={<BsEnvelope />} label="Email Address" value={contact.email} />
                        <DetailRow icon={<BsChatDots />} label="Message" value={contact.message} />
                        <DetailRow icon={<BsGeoAlt />} label="Address" value={contact.address} />
                        <DetailRow icon={<BsSticky />} label="Notes" value={contact.notes} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactDetails;
