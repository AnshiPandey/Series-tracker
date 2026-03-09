import SearchSeries from "./SearchSeries";
import SeriesData from "./TrackerDisplay";

function Home({onSearch, searchData, error, onAdd}) {

    return(
        <div>
            <h1 className="maintitle">Anime & TV Series Tracker</h1>
            <SearchSeries onSearch={onSearch} />

            {error && <p className="errorMsg">{error}</p>}

            {searchData && <SeriesData key={searchData.imdbID} show={searchData} onAdd={onAdd}/>}
        </div>
    )
};

export default Home;