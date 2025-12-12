import Form from "./components/Form";
import output from from "./components/Output";
import { ThemeProvider,ThemeContext } from "./context/Themecontext";
import { useContext } from "react";
import { UseProvider } from "./context/Usercontext";

function container() {
  const {dark, toggleTheme} = useContext(ThemeContext);

  return (
    <div className={dark ? "dark-theme" : "light-theme"}>
      <h1>Context API React project</h1>

      <button className="theme-btn" onClick={toggleTheme}>
        {dark ? "switch to day mode" : "switch to night mode"}
      </button>


    </div>
  );
}

export default function App(){
  return (
    <ThemeProvider>
      <UseProvider>
        <container />
      </UseProvider>
    </ThemeProvider>
  );

};