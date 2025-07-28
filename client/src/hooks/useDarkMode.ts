import { useState, useEffect } from 'react';

export function useDarkMode() {
  // Initialize with localStorage value immediately
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('childrenDarkMode');
    return saved === 'true';
  });

  // Apply theme on mount and when state changes
  useEffect(() => {
    const html = document.documentElement;
    
    if (isDarkMode) {
      html.classList.add('dark');
      html.style.colorScheme = 'dark';
    } else {
      html.classList.remove('dark');
      html.style.colorScheme = 'light';
    }
  }, [isDarkMode]);

  // تطبيق التأثيرات البصرية عند تغيير الوضع
  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    
    // حفظ الحالة في localStorage أولاً
    localStorage.setItem('childrenDarkMode', newMode.toString());
    
    // ثم تحديث الحالة
    setIsDarkMode(newMode);
    
    const html = document.documentElement;
    
    if (newMode) {
      html.style.transition = 'background-color 0.8s ease-in-out';
      html.classList.add('dark');
      html.style.colorScheme = 'dark';
      document.body.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      
      // تأثيرات النجوم للوضع الداكن
      setTimeout(() => {
        const sparkles = document.createElement('div');
        sparkles.className = 'fixed inset-0 pointer-events-none z-50';
        sparkles.innerHTML = `
          <div class="absolute top-10 left-10 w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
          <div class="absolute top-20 right-20 w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
          <div class="absolute bottom-32 left-20 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
          <div class="absolute bottom-20 right-32 w-1 h-1 bg-purple-300 rounded-full animate-ping"></div>
        `;
        document.body.appendChild(sparkles);
        
        setTimeout(() => {
          if (document.body.contains(sparkles)) {
            document.body.removeChild(sparkles);
          }
        }, 2000);
      }, 100);
      
    } else {
      html.style.transition = 'background-color 0.8s ease-in-out';
      html.classList.remove('dark');
      html.style.colorScheme = 'light';
      document.body.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      
      // تأثيرات أشعة الشمس للوضع الفاتح
      setTimeout(() => {
        const sunRays = document.createElement('div');
        sunRays.className = 'fixed inset-0 pointer-events-none z-50';
        sunRays.innerHTML = `
          <div class="absolute top-16 left-16 w-1 h-1 bg-yellow-400 rounded-full animate-ping"></div>
          <div class="absolute top-24 right-24 w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></div>
          <div class="absolute bottom-40 left-24 w-1 h-1 bg-yellow-500 rounded-full animate-bounce"></div>
          <div class="absolute bottom-24 right-40 w-1.5 h-1.5 bg-orange-300 rounded-full animate-ping"></div>
        `;
        document.body.appendChild(sunRays);
        
        setTimeout(() => {
          if (document.body.contains(sunRays)) {
            document.body.removeChild(sunRays);
          }
        }, 2000);
      }, 100);
    }
  };

  return { isDarkMode, toggleDarkMode };
}