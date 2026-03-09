import { useState } from 'react';
import './App.css';
import Header from "./components/header";
import Watchlist from './components/Watchlist';
import { Routes,Route } from 'react-router-dom';
import Home from './components/home';
import Discussion from './components/discussion';
import "./components/discussion.css";
import "./components/header.css";
import "./components/SearchSeries.css";
import "./components/TrackerDisplay.css";
import "./components/home.css";
import "./components/Watchlist.css";
import Footer from './components/footer';
import "./components/footer.css";

function App() {
  const API_KEY = "21353b02"
  const BASE_URL = "https://www.omdbapi.com/?t="
  
  const[searchData, setSearchData] = useState(null);
  const[error, setError] = useState("");
  const[watchlist, setWatchList] = useState([]);

  const checkTitle = async(title) => {
    setError("");
    try{
      const response = await fetch(`${BASE_URL}${title}&apikey=${API_KEY}`);
      
      const data = await response.json();

      if(data.Response === "False"){
        setError("Show not found.Please try again!!!");
        setSearchData(null);
        return;     
      }

      setSearchData(data);

    }catch(err){
      console.error("Fetch Error", err);
      setError("Failed to fetch show. Check your internet connection and try again later!!!");
      setSearchData(null);
    }
  };

  const addToWatchlist = (show) => {
    const exists = watchlist.find(item => item.imdbID === show.imdbID);
    if(exists) return;

    setWatchList([...watchlist, {...show, status:"Watching", watchedEpisodes: show.watchedEpisodes || 0, totalEpisodes:show.totalEpisodes || 0, rating: show.rating || "No Rating!!", views: show.views||"Not Shared!!"}]);
  };

  const updateStatus = (id, status) => {
    setWatchList(
      watchlist.map(show =>
        show.imdbID === id ? { ...show, status } : show
      )
    );
  };

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home onSearch={checkTitle} searchData={searchData} error={error} onAdd={addToWatchlist}/>} />
        <Route path="/discussion" element={<Discussion />} />
        <Route path='/watchlist' element={<Watchlist watchlist={watchlist} onStatusChange={updateStatus}/>}/>
      </Routes>
      < Footer />
      </div>
  );
}

export default App;
