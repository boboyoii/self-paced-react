import ModalButton from './ModalButton';
import ModalTitle from './ModalTitle';

function RestaurantInfoModal({ restaurantDetail, setViewId }) {
  const { name, description } = restaurantDetail;

  const closeModal = () => {
    setViewId(null);
  };

  return (
    <div className="modal modal--open">
      <div className="modal-backdrop"></div>
      <div className="modal-container">
        <ModalTitle title={name} />

        <div className="restaurant-info">
          <p className="restaurant-info__description text-body">
            {description}
          </p>
        </div>

        <ModalButton label={'닫기'} handleClick={closeModal} />
      </div>
    </div>
  );
}

export default RestaurantInfoModal;
