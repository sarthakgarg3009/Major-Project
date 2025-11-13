import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
import { SearchContext } from '../../context/SearchContext'

const Navbar = ({setShowLogin}) => {

    const [menu,setMenu] = useState("menu");
    const {getTotalCartAmount,token,setToken} = useContext(StoreContext);
    const navigate = useNavigate();
    const logout = () => {
      localStorage.removeItem("token");
      setToken("");
      navigate("/")
    }
    const {searchTerm, setSearchTerm } = useContext(SearchContext);

    // ✅ Function to scroll to search results
  const scrollToResults = () => {
    const resultsSection = document.getElementById("food_display");
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ✅ Function to handle search on button click
  const handleSearch = () => {
    if (searchTerm.trim() !== "") {
      scrollToResults();
    }
  };

  // ✅ Function to handle Enter key press in the search bar
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault(); // Prevents form submission behavior
      handleSearch();
    }
  };

  return (
    <div className='navbar'>
      <Link to='/'><img src={assets.logo} alt="Logo" /></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
        <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
        <a href='#app-download' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>Contact Us</a>
        <a href='#footer' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile App</a>
      </ul>
      <div className='navbar-right'>
        <div className="search-function">
          <input type="text" placeholder='Search...' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={handleKeyDown}/>
          <button onClick={handleSearch}><img src={assets.search_icon} alt="" /></button>
        </div>
        <div className='navbar-search-icon'>
            <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
            <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        {!token?<button onClick={()=>setShowLogin(true)}>Sign Up</button>
        :<div className='navbar-profile'>
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-profile-dropdown">
              <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
              <hr />
              <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
            </ul>
          </div>}
          
      </div>
    </div>
  )
}

export default Navbar
