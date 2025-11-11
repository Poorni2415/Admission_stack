const Datadetails = ({data})   => {
  return (
    <div className="details">
        <h3>ID no: {data.id}</h3>
    <p>Age: {data.age}</p>
    <p>Height: {data.height}</p>
    <p>Weight: {data.weight}</p>
    <p>BMI: {data.bmi}</p>
    <p>Category: {data.bmi_category}</p>

     </div>
  );
    }
    export default Datadetails;
    