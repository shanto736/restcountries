import { useEffect } from "react";
import { useState } from "react";
import Country from "../Country/Country";
import './Countries.css'
const Countries = () => {
    const [countries, setcountries] = useState([]);
    const [displaycountry, setdisplaycountry] = useState([]);   
    const handleDisplayCountry = (country) =>{
        console.log(country);
       const newUpdatedCountry = [...displaycountry, country];
       setdisplaycountry(newUpdatedCountry);
    }
        

    useEffect(() => {
        fetch('countries-lock.json')
        .then(res=> res.json())
        .then(data=> setcountries(data));},[])
    return (
        
        <div>
            <div
            ><h2>Total Country: {countries.length}</h2>
            <h3>Visited Country List: {displaycountry.length} </h3>
            {
                displaycountry.map(country=> <li key={country.id}>{country.country_name}</li >)  
            }
            </div>
            <div className="countries">
                {
            countries.map(country=> 
            <Country country={country} handleDisplayCountry={handleDisplayCountry} key={country.id}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;