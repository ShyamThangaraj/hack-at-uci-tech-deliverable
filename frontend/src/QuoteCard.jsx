function QuoteCard({name, message, time}){
    const date = new Date(time).toLocaleDateString("en-us", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <div className = "quote-card">
            <p className="quote-message">{message}</p>
            <p className="quote-author">{name}</p>
            <p className="quote-date">{date}</p>
        </div>
    );
}

export default QuoteCard;