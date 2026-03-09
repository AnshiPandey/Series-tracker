import React, { useState } from "react";

function Watchlist({ watchlist, onStatusChange }) {
  const [filter, setFilter] = useState("ALL");

  const filteredList =
    filter === "ALL"
      ? watchlist
      : watchlist.filter(show => show.status === filter);

  return (
    <div className="watchlist">
      <nav className="statusBtn">
        <button className="Btn" onClick={() => setFilter("Watching")}>Watching</button>
        <button className="Btn" onClick={() => setFilter("Completed")}>Completed</button>
        <button className="Btn" onClick={() => setFilter("On Hold")}>On Hold</button>
        <button className="Btn" onClick={() => setFilter("Dropped")}>Dropped</button>
        <button className="Btn" onClick={() => setFilter("Plan to Watch")}>Plan to Watch</button>
      </nav>

      <h2 className="watchhead">My Watchlist</h2>
      
      {filteredList.length === 0 && <p className="noshow">No shows here</p>}
      <div className="itemContainer">
      {filteredList.map(show => (
        <div key={show.imdbID} className="item">
          <img src={show.Poster} alt={show.Title} className="showimage"/>
          <p className="showtitlecontainer">
          <span className="showtitle">{show.Title}</span>
          </p>
          <p>
          <select className="showstatus"
            value={show.status}
            onChange={(e) =>
              onStatusChange(show.imdbID, e.target.value)
            }
          >
            <option className="option">Watching</option>
            <option className="option">Completed</option>
            <option className="option">On Hold</option>
            <option className="option">Dropped</option>
            <option className="option">Plan to Watch</option>
          </select>
          </p>
          {show.Type === "series" && (
            <p className="epi">
              You have watched{" "}
              <strong>{show.watchedEpisodes}</strong> out of{" "}
              <strong>{show.totalEpisodes}</strong> episodes
            </p>
          )}
          <p className="rate">
            Your Rating: {" "}<strong className="rateContent">{show.rating}</strong>
          </p>
          <p className="exp">
            Your Experience: {" "}<strong className="experience">{show.views}</strong>
          </p>
        </div>
      ))}
      </div>
    </div>
  );
}

export default Watchlist;

