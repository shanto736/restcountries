import './Country.css'
import { useState } from "react";
const Country = ({country, handleDisplayCountry}) => {
    const {id, country_name, flag, heading} = country;
    const [visited, setvisited] = useState(false);
    const visitedCountry = () =>{
        setvisited(!visited);
    }
    return (
        <div className="country">
            <h3>Country Id: {id}</h3>
            <h3>Country Name: {country_name}</h3>
            <img src={flag} alt="" />
            <h2>{heading}</h2>
            <button onClick={visitedCountry}>Visited</button>
            {visited? 'Visited' : 'Going'}
            <button onClick={()=>handleDisplayCountry(country)}>Mark as Visited</button>
        </div>
    );
};

export default Country;