function ModalButton({ label, handleClick }) {
  return (
    <div className="button-container" onClick={handleClick}>
      <button className="button button--primary text-caption">{label}</button>
    </div>
  );
}

export default ModalButton;
