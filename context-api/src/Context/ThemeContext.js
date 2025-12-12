import { Children, createContext, useActionState, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ Children }) => {
    const [dark, setDark] = useState(false);

    constoggleTheme = () => {
        setDark(!dark);
    };

    return (
        <ThemeContext.Provider value={{ dark, toggleTheme }}>
            { Children }
        </ThemeContext.Provider>

    );
};