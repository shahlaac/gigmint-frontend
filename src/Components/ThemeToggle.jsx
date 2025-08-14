import React from 'react'
import { useTheme } from '../ThemeContext';
import { HiMoon, HiSun } from 'react-icons/hi';



function ThemeToggle() {
     const { theme, toggleTheme } = useTheme();
  return (
    <div>
        <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-teal-700/10 text-teal-700 hover:bg-teal-700 hover:text-white transition duration-300"
    >
      {theme === 'dark' ? <HiSun size={20} /> : <HiMoon size={20} />}
    </button>
      
    </div>
  )
}

export default ThemeToggle
