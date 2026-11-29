import type { ReactNode } from "react"
import Header from "./Header"
import "./styles/PageContainer.css"

type PageContainerProps = {
    children: ReactNode
    contentClassName?: string
}

const PageContainer = ({ children, contentClassName = "" }: PageContainerProps) => (
    <main className="page-container">
        <Header />
        <div className={`page-container-content ${contentClassName}`.trim()}>
            {children}
        </div>
    </main>
)

export default PageContainer
