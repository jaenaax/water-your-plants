import NotifyButton from './NotifyButton';
import './PlantDetailCard.css';
import humidityJson from '../../../server/MQTT/humidityData.json'
import deleteIcon from '../assets/icons/delete-icon.png'

const PlantDetailCard = ({ plant, onDelete }) => {

  const stationValueRaw = humidityJson[plant.station]?.value || 0;
  const stationValue = Math.max(0, Math.round(stationValueRaw));


  const handleDelete = async () => {
    try {
      await onDelete(plant._id);
    } catch (error) {
      console.error('Error deleting plant:', error);
    }
  };

  return (
    <div className="plant-detail-card">
      <div className='div-wrap'>
        <h2>{plant.name}</h2>
        <button className="delete-button" onClick={handleDelete}>
          <img src={deleteIcon} alt="delete Icon" className='delete-icon'/>
        </button>
      </div>
      <p>{plant.description}</p>
      <div className="plant-stats">
      <img src={plant.image} alt="plant-img" className="plant-icon" />
        <div className="stat">
          <h3>{stationValue} %</h3>
          <p>Humidity</p>
        </div>
      </div>
        <NotifyButton text="Notify me!" onClick={() => alert('Notification set!')} />
    </div>
  );
};

export default PlantDetailCard;