import '../components/styles/CardWord.css'



const CardWord = ({ word }: { word: string }) => {
    return (
        <div className="card-word">
            <p>{word}</p>
        </div>
    )
}

export default CardWord;