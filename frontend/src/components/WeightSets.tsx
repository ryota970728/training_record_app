export type WeightSetValue = {
  weight: string
  reps: string
}

type WeightSetsProps = {
  weightSets: WeightSetValue[]
  onChange: (index: number, value: WeightSetValue) => void
}

export const WeightSets = ({ weightSets, onChange }: WeightSetsProps) => {
  return (
    <div className="mt-5">
      {weightSets.map((value, index) => (
        <div key={index} className="flex items-center justify-center gap-6">
          <label className="flex items-center gap-[0.4rem]">
            <input
              type="number"
              value={value.weight}
              onChange={(e) => onChange(index, { ...value, weight: e.target.value })}
              className="w-18 rounded-none border-0 border-b-2 border-[#ccc] bg-transparent py-[0.4rem] text-center text-[1.2rem] font-semibold outline-none transition-all duration-200 appearance-none"
            />
            kg
          </label>

          <label className="flex items-center gap-[0.4rem]">
            <input
              type="number"
              value={value.reps}
              onChange={(e) => onChange(index, { ...value, reps: e.target.value })}
              className="w-18 rounded-none border-0 border-b-2 border-[#ccc] bg-transparent py-[0.4rem] text-center text-[1.2rem] font-semibold outline-none transition-all duration-200 appearance-none"
            />
            回
          </label>
        </div>
      ))}
    </div>
  )
}

export default WeightSets
