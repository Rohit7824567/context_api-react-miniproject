import { useContext, useState } from "react";
import { UserContext } from "../context/Usercontext";

const Form = () => {
    const { setUser } = useContext(UserContext);

    const [name, setName] = useState("");
    const [age, setAge] = useState("");

    const handleUpadte = () => {
        setUser({ name, age });
    };

    return (
        <div className="form-box">
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />

            <label>Age</label>
            <input value={age} onChange={(e) => setAge(e.target.value)} />

            <button onClick={handleUpadte}>Update</button>
        </div>
    );
};

export default Form;