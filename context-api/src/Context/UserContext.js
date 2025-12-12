import { Children, createContext, useState} from 'react'

export const UserContext = createContext();

export const UseProvider = ({ Children}) => {
    const [user, setUser] = useState({
        name: "",
        age: ""
    });

    return (
        <UserContext.Provider value={{ user, setUser }}> {Children} </UserContext.Provider>

    );
};

