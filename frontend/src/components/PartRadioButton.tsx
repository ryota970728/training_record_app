import type { PartItem } from '../types/types'

type Props = {
  name: string
  part: PartItem
  selectedPartId: number
  onChange: (partId: number) => void
}

export const PartRadioButton = ({ name, part, selectedPartId, onChange }: Props) => {
  const isSelected = selectedPartId === part.part_id

  return (
    <label
      className={`flex min-w-[3rem] cursor-pointer select-none items-center justify-center border p-1 mb-[5px] text-center text-[1.3rem] transition-all duration-200 ${
        isSelected ? 'font-bold text-white' : ''
      }`}
      style={
        isSelected
          ? {
              backgroundColor: part.part_color,
              borderColor: part.part_color
            }
          : undefined
      }
    >
      <input
        type="radio"
        name={name}
        value={part.part_id}
        checked={isSelected}
        onChange={() => onChange(part.part_id)}
        className="hidden"
      />
      {part.part_name}
    </label>
  )
}

export default PartRadioButton
