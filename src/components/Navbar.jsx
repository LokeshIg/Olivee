import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import { CartContext } from '../process/CartProvider';
import { BsCart } from 'react-icons/bs';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWomenMenu, setShowWomenMenu] = useState(false);
  const [showMenMenu, setShowMenMenu] = useState(false);
  const [showKidsMenu, setShowKidsMenu] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const { cart } = useContext(CartContext);

  return (
    <nav className='navbar'>
      <div className='nav-container'>
        
        <Link to='/' className='nav-logo'>O L I V E</Link>
        

        <div className={`nav-menu ${isOpen ? "active" : ''}`}>
          <Link to='/' className='nav-item' onClick={() => setIsOpen(false)}>HOME</Link>

          {/* Women Dropdown */}
          <div
            className='nav-item dropdown-parent'
            onMouseEnter={() => setShowWomenMenu(true)}
            onMouseLeave={() => setShowWomenMenu(false)}
          >
            
            
            <Link to='/Women' className='nav-link' onClick={() => setIsOpen(false)}>WOMEN</Link>
            {showWomenMenu && (
              <div className='dropdown'>
                <div className='dropdown-column'>
                  <h4>Topwear</h4>
                  <Link to='/women/'>Tops & Tees</Link>
                  <Link to='/women/'>Shirts</Link>
                  <Link to='/women/'>Tunics</Link>
                  <Link to='/women/'>Shrugs</Link>
                </div>

                <div className='dropdown-column'>
                  <h4>Dresses & Jumpsuits</h4>
                  <Link to='/women/'>Dresses</Link>
                  <Link to='/women/'>Jumpsuits</Link>
                  <Link to='/women/'>Curves (Plus Size)</Link>
                </div>

                <div className='dropdown-column'>
                  <h4>Indian Wear</h4>
                  <Link to='/women/'>Kurtas & Kurtis</Link>
                  <Link to='/women/'>Suits & Sets</Link>
                  <Link to='/women/'>Sarees</Link>
                </div>
              </div>
            )}
          </div>

          <div
            className='nav-item dropdown-parent'
            onMouseEnter={() => setShowMenMenu(true)}
            onMouseLeave={() => setShowMenMenu(false)}
          >
            
            
            <Link to='/men' className='nav-link' onClick={() => setIsOpen(false)}>MEN</Link>
            {showMenMenu && (
              <div className='dropdown'>
                <div className='dropdown-column'>
                  <h4>Topwear</h4>
                  <Link to='/men/'>T-Shirts</Link>
                  <Link to='/men/'>Polos</Link>
                  <Link to='/men/'>Casual Shirts</Link>
                  <Link to='/men/'>Formal Shirts</Link>
                </div>

                <div className='dropdown-column'>
                  <h4>Sport</h4>
                  <Link to='/men/'>Tees & Polos</Link>
                  <Link to='/men/'>Trackpants & Joggers</Link>
                  <Link to='/men/'>Shorts & 3/4ths</Link>
                </div>

                <div className='dropdown-column'>
                  <h4>Winterwear</h4>
                  <Link to='/men/'>Sweatshirts & Hoodies</Link>
                  <Link to='/men/'>Sweaters & Cardigans</Link>
                  <Link to='/men/'>Jackets</Link>
                  <Link to='/men/'>Accessories</Link>
                </div>
              </div>
            )}
          </div>


          <div
            className='nav-item dropdown-parent'
            onMouseEnter={() => setShowKidsMenu(true)}
            onMouseLeave={() => setShowKidsMenu(false)}
          >
            
            
            <Link to='/kids' className='nav-link' onClick={() => setIsOpen(false)}>KIDS</Link>
            {showKidsMenu && (
              <div className='dropdown'>
                <div className='dropdown-column'>
                  <h4>Boys</h4>
                  
                  <Link to='/kids/'>Shirts</Link>
                  <Link to='/kids/'>Jeans & Trousers</Link>
                  <Link to='/kids/'>Track Pants & Joggers</Link>
                  <Link to='/kids/'>Shorts & 3/4ths</Link>
                  <Link to='/kids/'>Clothing Sets</Link>
                  <Link to='/kids/'>Value Packs</Link>
                
                </div>

                <div className='dropdown-column'>
                  <h4>Girls</h4>
                  <Link to='/kids/'>Tops & Tees</Link>
                  <Link to='/kids/'>Shirts</Link>
                  <Link to='/kids/'>Dresses</Link>
                  <Link to='/kids/'>Leggings</Link>
                  <Link to='/kids/'>Jeans & Trousers</Link>
                  <Link to='/kids/'>Track Pants & Joggers</Link>
                  <Link to='/kids/'>Shorts & Skirts</Link>
                  
                </div>

                <div className='dropdown-column'>
                  <h4>Kids Accessories</h4>
                  <Link to='/kids/'>Bags</Link>
                  <Link to='/kids/'>Caps</Link>
                  <Link to='/kids/'>Socks</Link>
                  <Link to='/kids/'>Back to School</Link>
                  <Link to='/kids/'>Soft Toys</Link>
                   <Link to='/kids/'>Jewellery</Link>
                  <Link to='/kids/'>Winter Accessories</Link>
                </div>

                
              </div>
            )}
          </div>

          
          <Link to='/contact' className='nav-item' onClick={() => setIsOpen(false)}>CONTACT</Link>
        </div>

        <div className="cart-icon">
          <Link to='/cart' className="cart-link">
            <span>MY CART</span>
            <BsCart size={20} />
            <span className="cart-count">{cart.length}</span>
          </Link>
        </div>

        <div className='nav-icon' onClick={toggleMenu}>
          <div className={`bar1 ${isOpen ? 'change' : ''}`}></div>
          <div className={`bar2 ${isOpen ? 'change' : ''}`}></div>
          <div className={`bar3 ${isOpen ? 'change' : ''}`}></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
