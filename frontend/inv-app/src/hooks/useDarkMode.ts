import { useState, useEffect } from 'react';

const color = 'red';
export default function useDarkMode() {
  let savedDarkModeBoolean: boolean;
  const savedDarkModeString = localStorage.getItem('darkMode');
  if (!savedDarkModeString) {
    savedDarkModeBoolean = window.matchMedia("(prefers-color-scheme: dark)").matches ? true : false
  } else {
    savedDarkModeBoolean = savedDarkModeString === 'true' ? true : false
  }
  const [isDarkMode, setIsDarkMode] = useState<boolean>(savedDarkModeBoolean);

  useEffect(() => {
    if(!isDarkMode) {
      document.documentElement.setAttribute('data-theme', `${color}-light`)
      localStorage.setItem('darkmode', 'false')
    } else {
      document.documentElement.setAttribute('data-theme', `${color}-dark`)
      localStorage.setItem('darkmode', 'true')
    }
  }, [isDarkMode])

  return { isDarkMode, setIsDarkMode }
}