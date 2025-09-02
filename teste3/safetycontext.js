import React, { createContext, useContext, useState, useCallback } from 'react';
import { quickExitUrl } from '../mock';

const SafetyContext = createContext();

export const useSafety = () => {
  const context = useContext(SafetyContext);
  if (!context) {
    throw new Error('useSafety must be used within a SafetyProvider');
  }
  return context;
};

export const SafetyProvider = ({ children }) => {
  const [isHelpMode, setIsHelpMode] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [lastClickTime, setLastClickTime] = useState(0);

  // Quick exit function
  const quickExit = useCallback(() => {
    // Clear browsing history entry for this site
    window.history.replaceState(null, '', quickExitUrl);
    window.location.replace(quickExitUrl);
  }, []);

  // Triple click detection for help mode
  const handleTripleClick = useCallback((event) => {
    const now = Date.now();
    const timeDiff = now - lastClickTime;

    if (timeDiff < 500) {
      setClickCount(prev => prev + 1);
    } else {
      setClickCount(1);
    }

    setLastClickTime(now);

    if (clickCount >= 2) {
      setIsHelpMode(true);
      setClickCount(0);
    }
  }, [clickCount, lastClickTime]);

  // ESC key listener for quick exit
  React.useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'Escape') {
        quickExit();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [quickExit]);

  const value = {
    isHelpMode,
    setIsHelpMode,
    quickExit,
    handleTripleClick
  };

  return (
    <SafetyContext.Provider value={value}>
      {children}
    </SafetyContext.Provider>
  );
};