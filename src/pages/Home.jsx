import MovieCard from "../components/MovieCard"
import { useState } from "react";
import "../css/Home.css"

function Home (){
   const movies=[
    {id :1,title :"john wick", release_date:"2005"},
    {id :2,title :"terminator", release_date:"1995"}, 
    {id :3,title :"The Matrix", release_date:"2001"},
    {id :4,title :"Dhurandar", release_date:"2025"} 
   ];
 const [searchQuery, setSearchQuery]=useState("");


   const handleSearch = (e)=>{
        e.prevantDefault();
        alert(searchQuery);

   };


  return(
       <div className="home">
          <form onSubmit={handleSearch} className="search-form">
             <input type="text" placeholder="search movie" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} className="search-input"/>
              <button type="submit"  className="search-button">Search</button>
          </form>

          <div className="movies-grid">
            {movies.map((movie) => ( movie.title.toLowerCase().startsWith(searchQuery)&&<MovieCard key={movie.id} movie={movie}/>))}
          </div>
         
           
       </div>

  )


}
export default Home