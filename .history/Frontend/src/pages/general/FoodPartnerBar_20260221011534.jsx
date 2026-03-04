import React from 'react';

const FoodPartnerBar = ({
  icon,
  businessName,
  displayName,
  description,
  onVisitStore,
  theme = 'light'
}) => {
  const baseClasses = "fixed bottom-4 left-4 flex items-center gap-3 p-3 bg-white/90 backdrop-blur-[10px] rounded-xl shadow-lg border border-white/20 z-[1000] max-w-[300px] font-['-apple-system','BlinkMacSystemFont','Segoe_UI',Roboto,sans-serif] transition-all duration-300";
  const darkClasses = theme === 'dark' ? "bg-black/80 text-white border-white/10 shadow-black/30" : "";

  return (
    <div className={`${baseClasses} ${darkClasses}`} role="complementary" aria-label="Food partner information">
      <div className="flex-shrink-0">
        {icon ? <img src={icon} alt={`${businessName} icon`} className="w-10 h-10 rounded-lg object-cover" /> : <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>🍽️</div>}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm mb-0.5 whitespace-nowrap overflow-hidden text-ellipsis">{businessName}</div>
        <div className={`text-xs mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{displayName}</div>
        <div className={`text-xs leading-relaxed line-clamp-2 overflow-hidden ${theme === 'dark' ? 'text-gray-300' : 'text-gray-500'}`}>{description}</div>
      </div>
      <button
        className="bg-red-500 text-white border-none py-2 px-3 rounded-full text-xs font-medium cursor-pointer transition-colors hover:bg-red-600 focus:outline-2 focus:outline-blue-500 focus:outline-offset-2 flex-shrink-0"
        onClick={onVisitStore}
        aria-label={`Visit ${businessName} store`}
        tabIndex={0}
      >
        Visit Store
      </button>
    </div>
  );
};

export default FoodPartnerBar;