import { Link } from "react-router-dom";
import CardWord from "../components/CardWord";
import PageContainer from "../components/PageContainer";
import '../pages/styles/Home.css'


const Home = () => {
    return (
        <PageContainer contentClassName="home-container">
            <h1>Palabras encadenadas</h1>
            <p>¿Cómo jugar?</p>
            <p>
                Mira la última letra. 
                La siguiente palabra tiene que comenzar con ella.
            </p>
            {/* Tarjetas de palabras de ejemplo */}
            <section className="cards-container">
                <CardWord word="Casa" />
                <CardWord word="Arbol" />
                <CardWord word="Luna" />
            </section>
            

           <Link to="/game" className="btn-primary">
                Comenzar el juego
            </Link>
            <Link to="/leaderboard" className="btn-leaderboard">
                Ver tablero historico
            </Link>
        </PageContainer>
    )
}

export default Home;