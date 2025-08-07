import { FavouriteContext } from "../context"
import { useLocalStorage } from "../hooks"

const FavouriteProvider=({children})=>{      // composition pattern
   const[favourites,setFavourites]=useLocalStorage("favourites",[])

   const addToFavourites=(latitude,longitude,location)=>{
      setFavourites([
        ...favourites,{
            latitude:latitude,
            longitude:longitude,
            location:location
        }]
      )
   }

   const removeFromFavourites=(location)=>{
    const restFavourites=favourites.filter((b)=>b.location!==location)
    setFavourites(restFavourites)

   }
    return (
        <FavouriteContext.Provider value={{addToFavourites,removeFromFavourites,favourites}}>
            {children}
        </FavouriteContext.Provider>
    )
}

export default FavouriteProvider