import React, { useState } from "react";

function SearchSeries({onSearch}){
    const [title, setTitle] = useState("");

    const submit = (e) => {
        e.preventDefault();
        if(title.trim()){
            onSearch(title);
            setTitle("")
        }
    };

    return (
        <form className="search" onSubmit={submit}>
            <input
            className="inputTitle"
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />
            <button className="searchBtn">Search</button>
        </form>
    )
}

export default SearchSeries;