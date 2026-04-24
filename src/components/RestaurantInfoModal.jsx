import ModalButton from './ModalButton';
import ModalTitle from './ModalTitle';

function RestaurantInfoModal({ restaurant, onClose }) {
  return (
    <div className="modal modal--open">
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-container">
        <ModalTitle title={restaurant.name} />

        <div className="restaurant-info">
          <p className="restaurant-info__description text-body">
            {restaurant.description}
          </p>
        </div>

        <ModalButton label={'닫기'} handleClick={onClose} />
      </div>
    </div>
  );
}

export default RestaurantInfoModal;
