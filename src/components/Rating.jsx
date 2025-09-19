import { useState } from "react";
import Star from "./Star";
import Modal from "./Modal";
import Button from "./Button";

const Rating = ({heading}) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const stars = Array.from({ length: 5 }, (_, i) => i + 1);
    const feedbackMessages = ['Terrible 👎', 'Poor 👍', 'Fair 😊', 'Good 😇', 'Exelent 🤩']
    const closeModal = () => {
        setSubmitted(false);
        setRating(0);
        setHover(0);
    }

    const handleSubmit = () => {
        if(rating > 0) {
            setSubmitted(true);
        }
    };

    return (    
        <div className="rating-container">
            <h2>{heading}</h2>
            <div className='stars'>
                {stars.map((star, index) => (
                    <Star 
                        key={star} 
                        star={star}
                        rating={rating}
                        hover={hover}
                        ratingClick={setRating}
                        ratingMouseEnter={setHover}
                        ratingMouseLeave={() => setHover(null)}
                    />
                ))}
            </div>
            {rating > 0 && <p className="feedback">{ feedbackMessages[rating - 1 ] }</p>}

            <Button 
                css="submit-btn"
                onClick={handleSubmit}
                disabled={rating === 0}
            >
                Submit
            </Button>
            <Modal isOpen={ submitted } onClose={ closeModal } rating={ rating } />
        </div>
    );
};

export default Rating;