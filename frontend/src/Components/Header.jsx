import logo from '../assets/cheeck_aby.png';

function Header() {
  return(
    <header className="d-flex justify-content-between">
        {/* logo */}
        <div>
            <a className='d-flex align-items-center' href="/">
                <img src={logo} alt="logo" width={70}/>
                <h4 className='text-shadow ms-0 mb-0'>CHEECK'ABY</h4>
            </a>
        </div>
        {/* menu */}
        <ul className="nav justify-content-end">
            {/* <div className='ms-1 d-flex btn-dark-mode'></div> */}
            <li className="nav-item me-3 mr-3"><a href="/" className="nav-link">Jouer</a></li>
            <li className="nav-item me-3 mr-3"><a href="" className="nav-link">Apprendre</a></li>
            <li className="nav-item me-3 mr-3"><a href="/apropos" className="nav-link">A propos</a></li>
            <p className="couleur_primaire p-1 rounded mt-1">Se connecter</p>
        </ul>
    </header>
  )
}
export default Header;