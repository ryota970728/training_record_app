import { Fragment, useState } from 'react'
import { useTraining } from '../features/hooks/useTraining'
import { RecordForm } from '../components/RecordForm'
import { getLocalDateString } from '../utils/date'

export const TrainingRecord = () => {
  const [activeRecordTab, setActiveRecordTab] = useState<'record' | 'today'>('record')
  const { recordDataList } = useTraining()
  const todayRecordList = recordDataList.filter(
    record => record.create_date === getLocalDateString()
  )

  return (
    <div className="mx-[10px] my-5">
      <div
        className="mx-auto flex max-w-xl gap-2"
        role="tablist"
        aria-label="トレーニング記録"
      >
        <button
          type="button"
          id="record-tab"
          role="tab"
          aria-selected={activeRecordTab === 'record'}
          aria-controls="record-tab-panel"
          className={`min-h-10 flex-1 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df5656] ${activeRecordTab === 'record' ? 'border-[#df5656] bg-[#df5656]/10 text-[#df5656]' : 'border-transparent text-[var(--text)] hover:bg-[var(--border)] hover:text-[var(--text-h)]'}`}
          onClick={() => setActiveRecordTab('record')}
        >
          記録
        </button>
        <button
          type="button"
          id="today-records-tab"
          role="tab"
          aria-selected={activeRecordTab === 'today'}
          aria-controls="today-records-tab-panel"
          className={`min-h-10 flex-1 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df5656] ${activeRecordTab === 'today' ? 'border-[#df5656] bg-[#df5656]/10 text-[#df5656]' : 'border-transparent text-[var(--text)] hover:bg-[var(--border)] hover:text-[var(--text-h)]'}`}
          onClick={() => setActiveRecordTab('today')}
        >
          本日の記録
        </button>
      </div>

      <div
        id="record-tab-panel"
        role="tabpanel"
        aria-labelledby="record-tab"
        hidden={activeRecordTab !== 'record'}
        className="mx-auto max-w-xl"
      >
        <RecordForm />
      </div>
      <div
        id="today-records-tab-panel"
        role="tabpanel"
        aria-labelledby="today-records-tab"
        hidden={activeRecordTab !== 'today'}
        className="mx-auto mt-4 max-w-xl"
      >
        {todayRecordList.length > 0 ? (
          <div className="rounded-b-lg border border-[#ccc]">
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
        ) : (
          <p className="p-4">本日の記録はありません。</p>
        )}
      </div>
    </div>
  )
}