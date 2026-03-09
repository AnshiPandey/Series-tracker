import React, { useState } from "react";

function SeriesData({show, onAdd}){
    const [views, setViews] = useState("");
    const [watchedEpisodes, setWatchedEpisodes] = useState("");
    const [totalEpisodes, setTotalEpisodes] = useState("");
    const [rating, setRating] = useState("");

    return(
        
        <div className="showdata">
            <h1 className="title">{show.Title}</h1>
            <p className="released">Released on: {show.Released}</p>
            <p className="genre">Genre: {show.Genre}</p>
            <img src={show.Poster}
                alt={show.Title}
                className="poster"
            />
            {show.Type === "series" && (
                <>
                <p>
                <label htmlFor="epiwatch" className="watchlabel">Episodes watched: </label>
                <input id="epiwatch" type="number" 
                value={watchedEpisodes} className="watch" min={0}
                onChange={(e) => setWatchedEpisodes(e.target.value === ""?"":Number(e.target.value))} />
                </p><p>
                <label htmlFor="totepi" className="totallabel">Total Episodes: </label>
                <input id="totepi" type="number" 
                value={totalEpisodes} className="total" min={0}
                onChange={(e) => setTotalEpisodes(e.target.value === ""?"":Number(e.target.value))} />
                </p>
                </>
            )}
            <p>
            <label htmlFor="rating" className="ratinglabel">Rating (1-5): </label>
            <input id="rating" className="rating" type="number" step={1} min={1} max={5}
            value={rating}
            onChange={(e) => setRating(e.target.value === ""?"":Number(e.target.value))}/>
            </p>
            <p className="viewscontainer">
            <label htmlFor="views" className="viewslabel">Share your experience: </label>
            <textarea id="views" className="views" placeholder="Write here..." rows={5} cols={20}
            value={views}
            onChange={(e) => setViews(e.target.value)}/>
            </p><br/>
            <button className="addWatchlistBtn" onClick={() => {
                onAdd({...show, watchedEpisodes, totalEpisodes,rating,views});
                alert("Added to Watchlist");
            }}>Add to Watchlist</button>
        </div>
       
    )
}

export default SeriesData;