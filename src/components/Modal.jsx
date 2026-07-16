function Modal({ children, onClose }) {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <button onClick={onClose} style={styles.close}></button>

        {children}
      </div>
    </div>
  );
}

export default Modal;