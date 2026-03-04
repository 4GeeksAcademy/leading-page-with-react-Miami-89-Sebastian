
const Card = ({cardImageUrl, cardTitle, cardDescription, cardButtonUrl, cardButtonContent}) => {
    return (
        <>
            <div className="card" >
                <img src={cardImageUrl} className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{cardTitle}</h5>
                    <p className="card-text">{cardDescription}</p>
                    <a href={cardButtonUrl} className="btn btn-primary">{cardButtonContent}</a>
                </div>
            </div>
        </>
    )
}


export default Card