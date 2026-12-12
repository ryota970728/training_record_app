import type { PartItem } from '../types/types'

type Props = {
  name: string
  partDataList: PartItem[]
  selectedPartId: number
  onChange: (partId: number) => void
}

export const PartRadioButton = ({ name, partDataList, selectedPartId, onChange }: Props) => (
  <div className="mx-auto flex w-max min-w-full flex-nowrap justify-center gap-1.5 overflow-x-auto">
    {partDataList.map((part) => {
      const isSelected = selectedPartId === part.part_id

      return (
        <label
          key={part.part_id}
          className={`flex shrink-0 cursor-pointer select-none items-center justify-center rounded-full border px-3 py-1 text-center text-sm whitespace-nowrap transition-all duration-200 ${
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
            className="hidden text-sm"
          />
          {part.part_name}
        </label>
      )
    })}
  </div>
)

export default PartRadioButton
