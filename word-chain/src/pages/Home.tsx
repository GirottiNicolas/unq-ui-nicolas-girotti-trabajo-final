import { Link } from "react-router-dom";
import CardWord from "../components/CardWord";
import Header from "../components/Header";


const Home = () => {
    return (
        <>
        <Header />
        <div>
            <h1>Palabras encadenadas</h1>
            <p>¿Cómo jugar?</p>
            <p>
                Mira la última letra. 
                La siguiente palabra tiene que comenzar con ella.
            </p>
            {/* Tarjetas de palabras de ejemplo */}
            <CardWord word="Casa" />
            <CardWord word="Arbol" />
            <CardWord word="Luna" />

            <Link to="/game">
                Jugar
            </Link>
        </div>
        </>

    )
}

export default Home;