//import logo from './logo.svg';
import ReactSwitch from 'react-switch';
import './App.css';
import Form from './Form';
import { createContext, useState } from 'react';

 export const ThemeContext=createContext(null);


function App() {

  const[theme,setTheme]=useState("dark");


  const toggleTheme=()=>{
    setTheme((curr)=>(curr === "light" ? "dark" : "light"));
  };




  return (
    <ThemeContext.Provider value={{theme,toggleTheme}}>

      <div className='App' id={theme}>
        <Form />
        <div className='switch'>
          <label>{theme ==="light"? "Light mode": "Dark mode"}</label>
          <ReactSwitch onChange={toggleTheme} checked={theme==="dark"}/>

        </div>
  
      </div>
    
    </ThemeContext.Provider>
  );
}

export default App;
