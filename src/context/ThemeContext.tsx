"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";


type Theme =
  "dark" |
  "light" |
  "black";


const ThemeContext = createContext<any>(null);



export function ThemeProvider({
  children
}:{
  children:React.ReactNode
}) {


  const [theme,setTheme] = useState<Theme>("dark");



  useEffect(()=>{

    document.documentElement.dataset.theme = theme;

  },[theme]);



  return (

    <ThemeContext.Provider
      value={{
        theme,
        setTheme
      }}
    >

      {children}

    </ThemeContext.Provider>

  );

}



export function useTheme(){

  return useContext(ThemeContext);

}