const Button = ({children, css, onClick, disabled}) => {
    return ( 
        <button 
            className={css} 
            onClick={onClick} 
            disabled={disabled}
        >
            {children}
        </button>
     );
}
//  testing
export default Button;