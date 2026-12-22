export default function ConfirmModal({ title, text, confirmLabel, onConfirm, onClose }) {
  return (
    <div className="modal modal-open" role="dialog" aria-modal="true">
      <div className="modal-box">
        <h3 className="font-display text-xl font-bold">{title}</h3>
        <p className="py-4">{text}</p>
        <div className="modal-action">
          <button className="btn" onClick={onClose}>Keep it</button>
          <button className="btn btn-error" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
