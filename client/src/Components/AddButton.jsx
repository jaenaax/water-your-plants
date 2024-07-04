import './AddButton.css';
import plusIcon from '../assets/icons/plus-icon.png';

const AddButton = ({ onClick }) => {
  return (
    <button className="add-button" onClick={onClick}>
      add plant
      <img src={plusIcon} alt="Plus Icon" />
    </button>
  );
};

export default AddButton;
