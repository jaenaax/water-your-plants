import './NotifyButton.css';
import alarmIcon from '../assets/icons/alarm-warning-fill.png';

const NotifyButton = ({ text, onClick }) => {
  return (
    <button className="notify-button" onClick={onClick}>
      <div className="notify-icon">
        <img className="notify-img" src={alarmIcon} alt="Alarm Icon" />
      </div>
      <span className="notify-text">{text}</span>
    </button>
  );
};

export default NotifyButton;