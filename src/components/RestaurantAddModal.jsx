import AddForm from './AddForm';
import ModalTitle from './ModalTitle';

function RestaurantAddModal() {
  return (
    <div className="modal modal--open">
      <div className="modal-backdrop"></div>
      <div className="modal-container">
        <ModalTitle title={'새로운 음식점'} />
        <AddForm />
      </div>
    </div>
  );
}

export default RestaurantAddModal;
