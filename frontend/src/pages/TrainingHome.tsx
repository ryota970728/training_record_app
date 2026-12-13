
import { useNavigate } from 'react-router-dom'
import { useTraining } from '../features/hooks/useTraining'
import { ProgressCircular } from '../components/ProgressCircular'
import { TrainingCalendar } from '../components/TrainingCalendar'
import { PlayIcon } from '../components/Icons'

export const TrainingHome = () => {
  // 部位リスト、メニューリスト
  const { partDataList, menuDataList, recordDataList } = useTraining()
  const navigate = useNavigate()

  return (
    <div className="mx-3 my-5">
      <TrainingCalendar recordDataList={recordDataList} />

      {partDataList.length === 0 || menuDataList.length === 0 ? (
        <ProgressCircular />
      ) : (
        <div className="mt-5">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-[#df5656] px-8 py-3 font-semibold text-sm text-white shadow-[0_2px_8px_rgba(139,30,30,0.15)] transition hover:border-white/35 hover:bg-[#c94848] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df5656]"
            onClick={() => navigate('/training-record')}
          >
            <PlayIcon className="h-3 w-3 text-white" />
            トレーニングを記録する
          </button>
        </div>
      )}
    </div>
  )
}
