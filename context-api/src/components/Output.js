import { useContext  } from "react";
import { UserContext } from "../Context/UserContext";

const output = () => {
    const { user } = useContext(UserContext);

    return (
        <div className="output-box">
            <h2>Name: {user.name}</h2>
            <h2>Age: {user.age}</h2>
        </div>
    );
};

export default output;