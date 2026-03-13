import React,{useRef} from "react";
 

function Nav() {
  return (
    <>
    <nav className="navbar">
      <h2 className="logo">Cartify</h2>

      <ul className="nav-links">
        <li>HOME</li>
        <li>PRODUCTS</li>
        <li>ORDERS</li>
      </ul>
    </nav>
    <nav className="navbar1">
        <center><h1>Welcome to <span className="brand">Cartify</span> 🛒 </h1></center> <br />
        <center><p>Discover the best product at unbeatable price</p></center>
        <center> <button><b>Shop now</b></button></center>
    </nav>
    </> 
  );
}

export default Nav;