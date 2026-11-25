import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg'
import '../components/styles/Header.css'



const Header = () => {
    return (
        <header className="header">
            <Link to="/">
                <img src={logo} alt="Logo" className="logo-img" />
            </Link>
            <Link to="/game">
                <p>Ir al juego</p>
            </Link>
        </header>
    )
}

export default Header;