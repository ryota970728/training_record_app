import { useTraining } from '../features/hooks/useTraining'

export const TrainingReference = () => {
  // トレーニング記録リスト
  const { recordDataList } = useTraining()

  const groupedRecordData = recordDataList.reduce<Record<string, typeof recordDataList>>((acc, record) => {
    const date = record.create_date
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(record)
    return acc
  }, {})

  const sortedGroupedRecordData = Object.keys(groupedRecordData)
    .map((date) => ({
      create_date: date,
      records: groupedRecordData[date],
    }))
    .sort((a, b) => new Date(b.create_date).getTime() - new Date(a.create_date).getTime())

  const getDayOfWeek = (dateString: string) => {
    const date = new Date(dateString)
    const daysOfWeek = ['日', '月', '火', '水', '木', '金', '土']
    return daysOfWeek[date.getDay()]
  }

  return (
    <div>
      {sortedGroupedRecordData.length > 0 ? (
        <>
          {sortedGroupedRecordData.map((group) => (
            <div key={group.create_date} className="p-2 text-[14px]">
              {/* 日付 */}
              <div className="text-left">
                {group.create_date} ({getDayOfWeek(group.create_date)})
              </div>

              {group.records.map((record) => (
                <div
                  key={record.record_id}
                  className="grid grid-cols-[1fr_7fr_auto] items-center border-b border-black p-[1%]"
                >
                  {/* 部位 */}
                  <div
                    className="col-[1/2] rounded-full py-1 text-center"
                    style={{ backgroundColor: record.part_master.part_color, color: '#FFFFFF' }}
                  >
                    {record.part_master.part_name}
                  </div>

                  <div className="col-[2/3] px-2 text-center">
                    {record.menu_master.menu_name}
                  </div>

                  {/* セット */}
                  <div className="col-[3/4] text-right">
                    {record.set_detail.map((set) => (
                      <div key={set.current_set}>
                        {set.weight}kg x {set.reps}回
                      </div>
                    ))}
                  </div>

                  {/* 備考 */}
                  <div className="col-[2/3] text-[10px]">
                    {record.note}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </>
      ) : (
        <p>登録されたトレーニングはありません。</p>
      )}
    </div>
  )
}
