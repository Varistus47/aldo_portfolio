
import "../csss/cards.css"

function Mycards({ header, text, link, button }) {

    return (
        <>
            <div className="card">
                <h5 className="card-header">{header}</h5>
                <div className="card-body">
                    <p className="card-text">{text}</p>
                    <a href={link} className="btn btn-primary" target="_blank">{button}</a>
                </div>
            </div>

        </>
    )
}

export default Mycards;