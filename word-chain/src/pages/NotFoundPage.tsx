import { Link } from "react-router-dom"
import PageContainer from "../components/PageContainer"
import "./styles/NotFoundPage.css"

const NotFoundPage = () => (
    <PageContainer contentClassName="not-found-container">
        <section className="not-found-content">
            <h1>Ruta inexistente</h1>
            <p>La ruta que buscas no existe.</p>
            <Link to="/" className="not-found-home-button">
                Mejor vuelve al Inicio
            </Link>
        </section>
    </PageContainer>
)

export default NotFoundPage
