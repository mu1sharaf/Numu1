import { useState, useEffect } from "react";

export default function MobileStatusBar() {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }));
    };

    updateTime();
    const timer = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between items-center px-6 py-2 text-sm font-semibold text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      <div className="flex items-center gap-1">
        <span>{currentTime}</span>
      </div>
      
      <div className="flex items-center gap-1">
        {/* Signal bars */}
        <div className="flex gap-1">
          <div className="w-1 h-3 bg-gray-900 dark:bg-gray-100 rounded-full"></div>
          <div className="w-1 h-3 bg-gray-900 dark:bg-gray-100 rounded-full"></div>
          <div className="w-1 h-3 bg-gray-900 dark:bg-gray-100 rounded-full"></div>
          <div className="w-1 h-2 bg-gray-900 dark:bg-gray-100 rounded-full"></div>
        </div>
        
        {/* WiFi icon */}
        <svg className="w-4 h-4 ml-1 text-gray-900 dark:text-gray-100" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1,9L3,11C5.69,8.31 9.69,6.5 14,6.5C18.31,6.5 22.31,8.31 25,11L27,9C23.73,5.73 18.84,3.5 14,3.5C9.16,3.5 4.27,5.73 1,9M5,13L7,15C8.26,13.74 10.74,12.5 14,12.5C17.26,12.5 19.74,13.74 21,15L23,13C20.91,10.91 16.74,9.5 14,9.5C11.26,9.5 7.09,10.91 5,13M9,17L11,19C11.57,18.43 12.74,17.5 14,17.5C15.26,17.5 16.43,18.43 17,19L19,17C17.66,15.66 15.33,14.5 14,14.5C12.67,14.5 10.34,15.66 9,17Z"/>
        </svg>
        
        {/* Battery */}
        <div className="flex items-center ml-1">
          <div className="w-6 h-3 border border-gray-900 dark:border-gray-100 rounded-sm relative">
            <div className="w-4 h-1.5 bg-green-500 rounded-sm m-0.5"></div>
          </div>
          <div className="w-0.5 h-1.5 bg-gray-900 dark:bg-gray-100 rounded-r-sm ml-0.5"></div>
        </div>
      </div>
    </div>
  );
}