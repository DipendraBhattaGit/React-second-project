import './App.css'

function App() {
  return (
    <div className="main-container">

      <header className='header'>
        <nav className="nav-container">
          <div className="nav-left">
            <div className='logo'>
              <img src="/images/logo.png" alt='logo'/>
            </div>
            <ul className='nav-links'>
              o <li><a href="#">Home</a></li>
              <li><a href="#">Menu</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className='login-btn'>
            <button>Login</button>
          </div>
        </nav>
      </header>


      <main className='hero-section'>
        <div className="hero-top">
          <div className='hero-text'>
             <h1>YOUR FEET <br /> DESERVE <br /> THE BEST</h1>
          </div>
          <div className='hero-image'> 
            <img src="/images/shoe.jpg" alt="shoe" />
          </div>
        </div>

        <div className="hero-bottom">
          <p className='description'>
            Your feet deserve the best and we’re here to help you with our shoes. 
            Quality and comfort in every step.
          </p>
          <div className='action-buttons'>
            <button className="btn">Shop Now</button>
            <button className="btn outline">Category</button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
