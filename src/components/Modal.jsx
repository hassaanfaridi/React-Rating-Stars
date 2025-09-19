import Button from "./Button";

const Modal = ({isOpen, onClose, rating }) => {
    if(!isOpen) return null;
    return(
    <div className="modal-overlay">
        <div className="modal">
            <h2>Thankyou</h2>
            <p>You Rated Us { rating } star{rating > 1 ? 's' : ''}</p>
                <Button css='close-btn' onClick={onClose}>Close</Button>
        </div>
    </div>
    );
}
 
export default Modal;