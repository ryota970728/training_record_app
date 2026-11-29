export const ProgressCircular = () => {
  return (
    <div className="fixed inset-0 z-[2] flex items-center justify-center bg-black/30">
      <div
        className="h-[30px] w-[30px] animate-spin rounded-full border-4 border-[#1867c0] border-t-[3px] border-t-transparent"
        role="status"
        aria-label="読み込み中"
      />
    </div>
  )
}

export default ProgressCircular
