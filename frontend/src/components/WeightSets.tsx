type WeightSetValue = {
  weight: string
  reps: string
}

type WeightSetsProps = {
  value: WeightSetValue
  onChange: (value: WeightSetValue) => void
}

export const WeightSets = ({ value, onChange }: WeightSetsProps) => {
  return (
    <div className="flex items-center justify-center gap-6">
      <label className="flex items-center gap-[0.4rem]">
        <input
          type="number"
          value={value.weight}
          onChange={(e) => onChange({ ...value, weight: e.target.value })}
          className="w-[70px] rounded-none border-0 border-b-2 border-[#ccc] bg-transparent py-[0.4rem] text-center text-[1.2rem] font-semibold outline-none transition-all duration-200 appearance-none"
        />
        kg
      </label>

      <label className="flex items-center gap-[0.4rem]">
        <input
          type="number"
          value={value.reps}
          onChange={(e) => onChange({ ...value, reps: e.target.value })}
          className="w-[70px] rounded-none border-0 border-b-2 border-[#ccc] bg-transparent py-[0.4rem] text-center text-[1.2rem] font-semibold outline-none transition-all duration-200 appearance-none"
        />
        回
      </label>
    </div>
  )
}

export default WeightSets
