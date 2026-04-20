import restaurants from '../data/restaurants.json';
import ModalButton from './ModalButton';
import ModalTitle from './ModalTitle';

function RestaurantInfoModal({ id = '1' }) {
  const restaurant = restaurants[id - 1];
  console.restaurant;

  return (
    <div className="modal modal--open">
      <div className="modal-backdrop"></div>
      <div className="modal-container">
        <ModalTitle title={restaurant.name} />

        <div className="restaurant-info">
          <p className="restaurant-info__description text-body">
            {restaurant.description}
          </p>
        </div>

        <ModalButton label={'닫기'} />
      </div>
    </div>
  );
}

export default RestaurantInfoModal;
