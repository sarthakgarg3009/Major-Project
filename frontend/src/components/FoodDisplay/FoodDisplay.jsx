import React, { useContext, useEffect, useState } from 'react';
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
import { SearchContext } from '../../context/SearchContext'

const FoodDisplay = ({category}) => {

    const {food_list} = useContext(StoreContext)
    const { searchTerm, searchResults, setSearchResults } = useContext(SearchContext);
    const [error, setError] = useState(null);

    useEffect(() => {
      if (searchTerm) {
        fetch(`http://localhost:5000/api/search?q=${searchTerm}`)
          .then((res) => {
            if (!res.ok) {
              throw new Error("Failed to fetch search results");
            }
            return res.json();
          })
          .then((data) => {
            setSearchResults(data);
            setError(null);
          })
          .catch((err) => {
            console.error("Error fetching search results:", err);
            setError("Failed to fetch search results. Please try again.");
          });
      } else {
        setSearchResults([]); // Clear results when search is empty
        setError(null);
      }
    }, [searchTerm, setSearchResults]);
  
    return (
      <div className="food_display" id="food_display">
      <h2>{searchTerm ? `Search Results for: ${searchTerm}` : "Top Dishes Near You"}</h2>

      <div className="food-display-list">
        {/* ✅ Show only search results if searching, otherwise show the full menu */}
        {searchTerm
          ? searchResults.length > 0
            ? searchResults.map((item, index) => (
                <FoodItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
              ))
            : null // ✅ If no results, show nothing
          : food_list.map((item, index) => {
              if (category === "All" || category === item.category) {
                return <FoodItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />;
              }
            })}
      </div>

      {/* ✅ Show error message if no results are found */}
      {searchTerm && searchResults.length === 0 && !error && (
        <p style={{ color: "red", textAlign: "center" }}>No food items found for {searchTerm}.</p>
      )}

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
    </div>
  )
}

export default FoodDisplay
