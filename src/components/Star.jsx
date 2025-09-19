const Star = ({star, hover, rating, ratingClick, ratingMouseEnter, ratingMouseLeave}) => {
    return <span 
                className={`star ${ star <= ( hover || rating ) ? 'active' : '' }`}
                onClick={() => ratingClick(star)}
                onMouseEnter={() => ratingMouseEnter(star)}
                onMouseLeave={ratingMouseLeave}
                >
                    {'\u2605'}
                </span>;
}
 
export default Star;