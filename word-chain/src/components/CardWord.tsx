import '../components/styles/CardWord.css'



const CardWord = ({ word, compact = false }: { word: string; compact?: boolean }) => {
    return (
        <div className={`card-word${compact ? ' card-word-compact' : ''}`}>
            <p>{word}</p>
        </div>
    )
}

export default CardWord;