import AddForm from './AddForm';
import ModalTitle from './ModalTitle';

function RestaurantAddModal({ onClose, onSubmit }) {
  return (
    <div className="modal modal--open">
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-container">
        <ModalTitle title={'새로운 음식점'} />
        <AddForm onClose={onClose} onSubmit={onSubmit} />
      </div>
    </div>
  );
}

export default RestaurantAddModal;
