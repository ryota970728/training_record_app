
import { Fragment } from 'react'
import { useTraining } from '../features/hooks/useTraining'
import { RecordForm } from '../components/RecordForm'
import { ProgressCircular } from '../components/ProgressCircular'
import { TrainingCalendar } from '../components/TrainingCalendar'
import { getLocalDateString } from '../utils/date'

export const TrainingHome = () => {
  // 部位リスト、メニューリスト
  const { partDataList, menuDataList, recordDataList } = useTraining()

  const todayRecordList = recordDataList.filter(record => record.create_date === getLocalDateString())

  return (
    <div className="training-home">
      <div className="mt-5">
        <TrainingCalendar recordDataList={recordDataList} />
      </div>

      {partDataList.length === 0 || menuDataList.length === 0 ? (
        <ProgressCircular />
      ) : (
        <>
          <RecordForm />
        </>
      )}

      <div className="mt-5 mb-5">
        {todayRecordList.length > 0 && (
          <div className="mx-[10px] rounded-b-lg border border-[#ccc]">
            {todayRecordList.map(record => (
              <Fragment key={record.record_id}>
                <div
                  className="font-bold text-white"
                  style={{ backgroundColor: record.part_master.part_color }}
                >
                  {record.menu_master.menu_name}
                </div>
                <div className="flex flex-col items-center gap-[5px] p-[5px]">
                  {record.set_detail.map(set => (
                    <div key={set.current_set} className="flex items-center gap-[50px]">
                      <div>{set.current_set}セット</div>
                      <div>{set.weight}kg x {set.reps}回</div>
                    </div>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
