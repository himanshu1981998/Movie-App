import MovieCard from "../components/MovieCard"
import { useEffect, useState } from "react";
import "../css/Home.css"
import { searchMovies ,getPopularMovies } from "../services/api";

function Home (){

const [error,setError]=useState(null);
const [loading,setLoading]=useState(true);
const [movies,setMovies]=useState([]);
const [searchQuery, setSearchQuery]=useState("");

  
useEffect(()=>{
   const loadPopularMovies= async ()=>{

    try{
      const popularMovies= await getPopularMovies();
      
      setMovies(popularMovies)
      console.log("api is calling")
    }catch(err){
       console.log(error);
       setError("failed to load movies....")
    }finally{
      setLoading(false)

    }

    }
    
     loadPopularMovies();
      
   },[])




 

   const handleSearch = async(e)=>{
          e.preventDefault();
        if(loading)return
        if(!searchQuery.trim()) return
         
        loading(true)
         try{
            const searchResult = await searchMovies(searchQuery)
               SetMovies(searchResult);
               setError(null)
         }catch(err){
                 console.log(err)
                 setError("failed to search movie")
         }finally{ 
             setLoading(false)
         }

   };


  return(
       <div className="home">
          <form onSubmit={handleSearch} className="search-form">
             <input type="text" placeholder="search movie" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="search-input"/>
              <button type="submit"  className="search-button">Search</button>
          </form>

          {error&&<div className="error-message">{error}</div>}

          {loading?<div className="loading-screen">loading.....</div>:
            <div className="movies-grid">

            {movies.map((movie) => ( movie.title.toLowerCase().startsWith(searchQuery)&&<MovieCard key={movie.id} movie={movie}/>))}
            </div>
            }

         
           
       </div>

  )


}
export default Home