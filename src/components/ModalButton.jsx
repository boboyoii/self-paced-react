function ModalButton({ label, handleClick }) {
  return (
    <div className="button-container">
      <button
        className="button button--primary text-caption"
        onClick={handleClick}
      >
        {label}
      </button>
    </div>
  );
}

export default ModalButton;
