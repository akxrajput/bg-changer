import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ThemeCheck from './components/ThemeCheck'
import { ThemeProvider } from './contexts/theme'
import BtnChange from './components/BtnChange'

function App() {
  const [themeMode , setThemeMode] = useState("light")


  const lightTheme = ()=>{
    setThemeMode("light")
  }

  const darkTheme = () =>{
    setThemeMode("dark")

  }

  useEffect(() =>{
      document.querySelector('html').classList.remove("light", "dark")
      document.querySelector('html').classList.add(themeMode)
  } ,[themeMode])


  return (
    <ThemeProvider value={{themeMode , lightTheme, darkTheme}}>


      <ThemeCheck/>
      <BtnChange />
      
       
    </ThemeProvider>
  )
}

export default App
