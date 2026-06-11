import React from "react";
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
  BsArrowLeft,
} from "react-icons/bs";

const DetailRow = ({ icon, label, value }) => {
  return (
    /* exact full-width row layout with matching borders and gaps from the image */
    <div className="flex items-start gap-4 py-4 border-b border-border-light dark:border-[#0b2647] last:border-0 group">
      {/* Circle Icon Badge - exact styling from image */}
      <div className="w-[42px] h-[42px] rounded-full bg-active-light dark:bg-[#051d3b]/60 border border-border-light dark:border-[#0b2f59]/50 flex items-center justify-center text-accent dark:text-[#3b82f6] shrink-0">
        {React.cloneElement(icon, { size: 18 })}
      </div>

      {/* Text Labels */}
      <div className="flex-1 min-w-0 pt-0.5">
        <p className="text-[11px] uppercase text-text-secondary-light dark:text-[#416896] font-sm mb-1">
          {label}
        </p>
        <p className="text-[13px] font-normal text-text-primary-light dark:text-[#bcd4ef] leading-normal break-words">
          {value || "Not provided"}
        </p>
      </div>

      {/* Copy Button - right aligned */}
      <button
        onClick={() => value && navigator.clipboard.writeText(value)}
        className="p-2 text-text-secondary-light dark:text-[#c9daed] opacity-40 group-hover:opacity-100 hover:text-accent dark:hover:text-[#3b82f6] transition-all duration-150 shrink-0 self-center"
      >
        <BsClipboard size={16} />
      </button>
    </div>
  );
};

const ContactDetails = ({ contact, activeMenu, onBack }) => {
  if (!contact) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-background-light dark:bg-[#001124] text-center p-8 select-none">
        <h2 className="text-[16px] text-text-secondary-light dark:text-[#416896] font-medium">{activeMenu}</h2>
        <p className="text-[13px] text-text-secondary-light/70 dark:text-[#416896]/70 mt-1">
          Select a contact to view details
        </p>
      </div>
    );
  }

  return (
    /* Exact unified background color from the screen capture */
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-[#001731] no-scrollbar select-none pb-16 font-sans">
      {/* Top Header Action Controls Bar */}
      <div className="flex items-center justify-between px-8 py-4 bg-background-light/90 dark:bg-[#001731]/90 backdrop-blur-md sticky top-0 z-20 border-b border-border-light dark:border-transparent">
        <button
          onClick={onBack}
          className="lg:hidden flex items-center gap-2 text-text-secondary-light dark:text-[#8dafd6] hover:text-accent dark:hover:text-white font-medium transition-colors"
        >
          <BsArrowLeft size={20} />
          <span className="text-[14px]">Back</span>
        </button>

        <div className="flex items-center gap-6 ml-auto text-[13px] font-medium tracking-wide">
          <button className="flex items-center gap-1.5 text-text-secondary-light dark:text-[#8dafd6] hover:text-accent dark:hover:text-white transition-colors">
            <BsPencilSquare size={14} />
            <span>Update</span>
          </button>
          <button className="flex items-center gap-1.5 text-text-secondary-light dark:text-[#8dafd6] hover:text-[#ef4444] transition-colors">
            <BsTrash size={14} />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Detail Core Content Layout Container */}
      <div className="w-full min-h-screen flex flex-col bg-background-light dark:bg-[#001731]  items-center py-5 select-none font-sans">
        {/* Unified Width Parent Container */}
        <div className="w-full max-w-[600px] px-6 sm:px-4 flex flex-col bg-card-light dark:bg-[#0b2747] rounded-md shadow-sm dark:shadow-none">
          {/* Profile Avatar Header Block - Seamlessly matching the flat background color */}
          <div className="w-full bg-active-light/30 dark:bg-[#0b2d54] py-10 flex flex-col items-center text-center mt-4 rounded-md">
            <div className="w-[124px] h-[124px] rounded-full overflow-hidden border-[3px] border-border-light dark:border-[#072d54] shadow-md mb-4 bg-background-light dark:bg-[#001124]">
              <img
                src={
                  contact.image || `https://i.pravatar.cc/300?u=${contact.id}`
                }
                alt={contact.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <h1 className="text-[17.5px] font-bold text-text-primary-light dark:text-[#bed8f5] tracking-wide mb-1.5">
              {contact.name}
            </h1>
            <p className="text-[13px] text-text-secondary-light dark:text-[#7198c4] font-normal tracking-wide max-w-md px-6">
              {contact.jobTitle ||
                "Investor Implementation Analyst, Harvey Inc"}
            </p>
          </div>

          {/* Detailed Rows List Container - Fixed width, same background, separated by a top margin */}
          <div className="w-full mt-1 flex flex-col pb-16 mb-0.5">
            <DetailRow
              icon={<BsPhone />}
              label="Mobile Phone"
              value={contact.phone || "303-570-0941"}
            />
            <DetailRow
              icon={<BsTelephone />}
              label="Home Phone"
              value={contact.homePhone || "543-769-0002"}
            />
            <DetailRow
              icon={<BsEnvelope />}
              label="Email Address"
              value={contact.email || "andre-allison@allison.hn"}
            />
            <DetailRow
              icon={<BsChatDots />}
              label="Message"
              value={
                contact.message ||
                `@${contact.name?.toLowerCase().replace(/\s+/g, "")}`
              }
            />
            <DetailRow
              icon={<BsGeoAlt />}
              label="Address"
              value={
                contact.address || "866 Romrog Way, Curtis, 69025, Nebraska"
              }
            />
            <DetailRow
              icon={<BsSticky />}
              label="Notes"
              value={
                contact.notes ||
                "Nulla vitae elit libero, a pharetra augue. Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Cras justo odio, dapibus ac facilisis in, egestas eget"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
