import axios from "axios"
import { useState,useEffect,useContext } from "react"
import { LocationContext } from "../context"

const useWeather=()=>{
    const[weatherData,setWeatherData]=useState({
        location:"",
        climate:"",
        temperature:"",
        maxTemperature:"",
        minTemperature:"",
        humidity:"",
        cloudPercentage:"",
        wind:"",
        time:"",
        longitude:"",
        latitude:""


    })
    const[loading,setLoading]=useState({
        state:false,
        message:""
    })
    const[error,setError]=useState(null)

    const{selectedLocation}=useContext(LocationContext)

    const fetchWeatherData=async(latitude,longitude)=>{
       try {
        setLoading({
            ...loading,
            state:true,
            message:"Fetching weather data"

        })
        
        const response=await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`)
        const updatedWeatherData={
            ...weatherData,
            location:response?.data?.name,
            climate:response?.data?.weather[0]?.main,
                    temperature:response?.data?.main?.temp,
        maxTemperature:response?.data?.main?.temp_max,
        minTemperature:response?.data?.main?.temp_min,
        humidity:response?.data?.main?.humidity,
        cloudPercentage:response?.data?.clouds?.all,
        wind:response?.data?.wind?.speed,
        time:response?.data?.dt,
        longitude:longitude,
        latitude:latitude


        }
        setWeatherData(updatedWeatherData)

       } catch (error) {
         setError(error)
        
       }finally{

                 setLoading({
            ...loading,
            state:false,
            message:""

        })
        

       }
    };

    useEffect(()=>{
        setLoading({
            ...loading,
            state:true,
            message:"Finding Location..."
        })
        if(selectedLocation.latitude && selectedLocation.longitude){
            fetchWeatherData(selectedLocation.latitude,selectedLocation.longitude)
        }else{
                    navigator.geolocation.getCurrentPosition(function(position){
        fetchWeatherData(position.coords.latitude,position.coords.longitude)

        })
 
        }
    },[selectedLocation.latitude,selectedLocation.longitude]);

    return{weatherData,loading,error}
}

export default useWeather