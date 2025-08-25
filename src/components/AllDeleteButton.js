import "./AllDeleteButton.css"

const AllDeleteButton = (props) =>
    {
        return (
            <button className="main-delete-button" onClick={props.deleteMovies}>Odebrat vše</button>
        )
    }

    export default AllDeleteButton