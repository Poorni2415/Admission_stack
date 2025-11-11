import {useState, useEffect} from 'react';
import Datadetails from '../components/data';
import Form from '../components/form';
const Home = () => {
const [data, setData] = useState(null);

useEffect(() => {
  const fetchData = async () => {
      const response = await fetch('/api/path');
      const result = await response.json();
      setData(result);
    } 
      fetchData() 
    },[])

  return (
    <div className="home">
      <div className="content">
        {data && data.map((data) => (
            <Datadetails key={data._id} data={data} />
        ))}
        </div>
        <div className="form">
          <Form />
        </div>
    </div>
  );
}

export default Home;