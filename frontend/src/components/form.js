import { useState } from "react";

const Form = () => {
    const [id, setId] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState("");
    const [bmi_category, setBmiCategory] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

    const data = { id, age, gender, height, weight, bmi, bmi_category };

    const response = await fetch('/api/path', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const json = await response.json();
    if (!response.ok) {
        setError(json.error);
    }
    if (response.ok) {
        setId('');
        setAge('');
        setGender('');
        setHeight('');
        setWeight('');
        setBmi('');
        setBmiCategory('');
        setError('');
        console.log('New data added:', json);
    }
    }

    return(

    <form className="create" onSubmit={handleSubmit}>
        <h3>Add New Data</h3>
    <label >Enter ID:</label>
    <input 
        type="number" 
        onChange={(e) => setId(e.target.value)}
        value={id}
    />

    <label >Enter Age:</label>
    <input 
        type="number" 
        onChange={(e) => setAge(e.target.value)}
        value={age}
    />
    <label
    >Enter Gender:</label>      
    <input 
        type="text" 
        onChange={(e) => setGender(e.target.value)}
        value={gender}
    />
    <label >Enter Height (in cm):</label>   
    <input 
        type="number" 
        onChange={(e) => setHeight(e.target.value)}
        value={height}
    />
    <label >Enter Weight (in kg):</label>
    <input 
        type="number" 
        onChange={(e) => setWeight(e.target.value)}
        value={weight}
    />
    <label >Enter BMI:</label>  
    <input 
        type="number" 
        onChange={(e) => setBmi(e.target.value)}
        value={bmi}
    />
    <label >Enter BMI Category:</label>  
    <input 
        type="text" 
        onChange={(e) => setBmiCategory(e.target.value)}
        value={bmi_category}
    />
    <button>Add Data</button>   
    {error && <div className="error">{error}</div>} 
    </form>
    )
}

export default Form;