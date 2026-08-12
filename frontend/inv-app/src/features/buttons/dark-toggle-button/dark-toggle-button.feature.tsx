import useDarkMode from "../../../hooks/useDarkMode";


export const DarkToggleButton = () => {
  const { isDarkMode, setIsDarkMode } = useDarkMode()

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  }

  return (
    <button data-testid='darkmode-toggle' aria-label="toggle darkmode" onClick={toggleDarkMode} className="flex relative items-center space-x-2 bg-surface p-2">{isDarkMode ? (
      <svg data-testid='darkmode-moon' xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="h-6 w-6 fill-primary "><path d="M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Z"/></svg>
    ) : (
      <svg data-testid="lightmode-sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="h-6 w-6 fill-primary"><path d="M440-800v-120h80v120h-80Zm0 760v-120h80v120h-80Zm360-400v-80h120v80H800Zm-760 0v-80h120v80H40Zm708-252-56-56 70-72 58 58-72 70ZM198-140l-58-58 72-70 56 56-70 72Zm564 0-70-72 56-56 72 70-58 58ZM212-692l-72-70 58-58 70 72-56 56Zm268 452q-100 0-170-70t-70-170q0-100 70-170t170-70q100 0 170 70t70 170q0 100-70 170t-170 70Z"/></svg>
    )
    }</button>
  )
}