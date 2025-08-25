import "./MovieDeleteButton.css"

const MovieDeleteButton = (props)=> {
    return (
        <button className="movie-delete-button" onClick={props.deleteMovie}>Odebrat</button>
    )
}

export default MovieDeleteButton