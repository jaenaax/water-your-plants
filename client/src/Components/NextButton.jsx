import './NextButton.css';

const NextButton = ({ onClick }) => {
  return (
    <button className="next-button" onClick={onClick}>
      next <span className="arrow-icon">→</span>
    </button>
  );
};

export default NextButton;