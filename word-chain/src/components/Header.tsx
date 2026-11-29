import { Link } from 'react-router-dom';
import '../components/styles/Header.css'
import { useState } from 'react';



const Header = () => {
    const [animationKey, setAnimationKey] = useState(0);
    const handleLogoClick = () => {
        setAnimationKey(prev => prev + 1);
    };

    return (
        <header className="header">
            <Link 
                to="/"
                className="logo-button"
                onClick={handleLogoClick}
                aria-label="Logo Palabrerío"
            >
                <span className="logo-word" key={animationKey}>
                    {'Palabrerío'.split('').map((letter, index) => (
                        <span className="logo-letter" key={index}>
                            {letter}
                        </span>
                    ))}
                </span>
            </Link>
            <Link to="/game" className="header-link">
                <p>Ir al juego</p>
            </Link>
        </header>
    )
}

export default Header;