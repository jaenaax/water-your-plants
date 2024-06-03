import './Button.css';

const Button = ({ text, onClick, variant }) => {
  const className = variant === 'secondary' ? 'button secondary' : 'button';

  return (
    <button className={className} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
