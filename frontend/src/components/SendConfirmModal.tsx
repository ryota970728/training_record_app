type RecordModalProps = {
  onCancel: () => void
  onOk: () => void
}

const RecordModal = ({ onCancel, onOk }: RecordModalProps) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="mb-2 text-2xl font-medium leading-[118%] tracking-[-0.24px] text-[var(--text-h)] max-[1024px]:text-xl">
          送信確認
        </h2>
        <p>送信しますか？</p>
        <div className="modal-actions">
          <button type="button" className="modal-button cancel" onClick={onCancel}>
            キャンセル
          </button>
          <button type="button" className="modal-button confirm" onClick={onOk}>
            OK
          </button>
        </div>
      </div>
    </div>
  )
}

export default RecordModal
