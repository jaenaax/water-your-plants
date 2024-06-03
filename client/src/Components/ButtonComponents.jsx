// AddButton.jsx
import './AddButton.css';
import plusIcon from '../assets/icons/plus-icon.png';

const AddButton = ({ onClick }) => {
  return (
    <button className="add-button" onClick={onClick}>
      <img src={plusIcon} alt="Plus Icon" />
    </button>
  );
};

export default AddButton;

// NextButton.jsx
import './NextButton.css';

const NextButton = ({ onClick }) => {
  return (
    <button className="next-button" onClick={onClick}>
      next <span className="arrow-icon">→</span>
    </button>
  );
};

export default NextButton;
