import { Link } from "react-router-dom";
import CardWord from "../components/CardWord";
import Header from "../components/Header";
import '../pages/styles/Home.css'


const Home = () => {
    return (
        <main className="home">
        <Header />
        <div className="home-container">
            <h1>Palabras encadenadas</h1>
            <p>¿Cómo jugar?</p>
            <p>
                Mira la última letra. 
                La siguiente palabra tiene que comenzar con ella.
            </p>
            {/* Tarjetas de palabras de ejemplo */}
            <main className="cards-container">
                <CardWord word="Casa" />
                <CardWord word="Arbol" />
                <CardWord word="Luna" />
            </main>
            

           <Link to="/game" className="btn-primary">
                Comenzar el juego
            </Link>
            <Link to="/leaderboard" className="btn-leaderboard">
                Ver tablero historico
            </Link>
        </div>
        </main>
    )
}

export default Home;