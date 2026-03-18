function CardItem({ title, imgURL, isVisited, children }) {
    return (
        <div className="card">
        <img src={imgURL} />
        <h2 className="card-title">{title}</h2>
        <p className="card-text">{children}</p>
      
        {isVisited ? (
          <span className="status-visited">✓ visitata</span>
        ) : (
          <span className="status-not-visited">✗ non visitata</span>
        )}
      </div>
    );
  }
  
  export default CardItem;  