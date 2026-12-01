import { useAtom } from 'jotai'
import { useTraining } from '../features/hooks/useTraining'
import {
  selectedMenuNameAtom,
  selectedPartIdAtom,
  recordFormNoteAtom,
  recordFormSetCountAtom,
  recordFormWeightSetsAtom,
  resetRecordFormAtom,
} from '../features/atoms/trainingAtom'
import { getLocalDateString } from '../utils/date'
import { WeightSets } from './WeightSets'
import { PartRadioButton } from './PartRadioButton'

import copyImg from '../assets/copy.png'
import plusImg from '../assets/plus.png'
import minusImg from '../assets/minus.png'

type WeightSetValue = {
  weight: string
  reps: string
}

export const RecordForm = () => {
  // 部位リスト、メニューリスト
  const { partDataList, menuDataList, submitRecord, isPending } = useTraining()
  // 選択中の部位IDを管理
  const [selectedPartId, setSelectedPartId] = useAtom(selectedPartIdAtom)
  // 選択中のメニュー名を管理
  const [selectedMenuName, setSelectedMenuName] = useAtom(selectedMenuNameAtom)
  // 選択された部位に基づいてメニューリストをフィルタリング
  const filteredMenuList = menuDataList?.filter((menu) => menu.part_id === selectedPartId) ?? []

  // セット数を管理
  const [setCount, setSetCount] = useAtom(recordFormSetCountAtom)
  // 重量とレップ数の詳細を管理
  const [weightSets, setWeightSets] = useAtom(recordFormWeightSetsAtom)

  // 備考を管理
  const [note, setNote] = useAtom(recordFormNoteAtom)
  const [, resetRecordForm] = useAtom(resetRecordFormAtom)

  // セット数の追加ハンドラー
  const handleAddSet = () => {
    const nextCount = setCount + 1
    setSetCount(nextCount)
    setWeightSets((prev) => [...prev, { weight: '', reps: '' }])
  }

  // セット数の削除ハンドラー
  const handleRemoveSet = () => {
    const nextCount = Math.max(1, setCount - 1)
    setSetCount(nextCount)
    setWeightSets((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev))
  }

  // 重量とレップ数の変更ハンドラー
  const handleSetChange = (index: number, value: WeightSetValue) => {
    setWeightSets((prev) => prev.map((item, i) => (i === index ? value : item)))
  }

  // 次のセットにコピーするハンドラー
  const handleCopy = () => {
    const nextEmptyIndex = weightSets.findIndex((set) => set.weight === '' && set.reps === '')
    if (nextEmptyIndex <= 0) {
      return
    }

    const sourceSet = weightSets[nextEmptyIndex - 1]
    if (!sourceSet.weight || !sourceSet.reps) {
      return
    }

    setWeightSets((prev) =>
      prev.map((item, index) =>
        index === nextEmptyIndex ? { ...sourceSet } : item
      )
    )
  }

  // トレーニング記録の送信ハンドラー
  const handleSend = () => {
    // メニューが選択されていない場合は送信を中止
    if (!selectedMenuName) {
      alert('メニューを選択してください。')
      return
    }

    // 重量とレップ数の入力が不完全な場合は送信を中止
    for (const set of weightSets) {
      if (!set.weight || !set.reps) {
        alert('すべてのセットの重量と回数を入力してください。')
        return
      }
    }

    // トレーニング記録のオブジェクトを作成
    const record = {
      partId: selectedPartId,
      menuName: selectedMenuName,
      setCount: weightSets.length,
      weight: Array.from({ length: weightSets.length }, (_, i) => Number(weightSets[i].weight) || 0),
      reps: Array.from({ length: weightSets.length }, (_, i) => Number(weightSets[i].reps) || 0),
      createDate: getLocalDateString(),
      note,
    }

    submitRecord(record, {
      onSuccess: () => {
        resetRecordForm()
      },
      onError: () => {
        alert('記録の送信に失敗しました。再度お試しください。')
        return
      }
    })
  }

  return (
    <div className="m-2 p-[10px]">
      <div className="m-[5px] flex justify-center px-[5%]">
        {partDataList?.map((part) => (
          <PartRadioButton
            key={part.part_id}
            name="record-part"
            part={part}
            selectedPartId={selectedPartId}
            onChange={(partId) => {
              setSelectedPartId(partId)
              setSelectedMenuName('')
            }}
          />
        ))}
      </div>

      <div className="m-[5px] inline-block">
        <select
          className="h-[25px] w-auto text-center text-[1rem]"
          value={selectedMenuName}
          onChange={(event) => setSelectedMenuName(event.target.value)}
        >
          <option disabled value="">
            選択してください
          </option>
          {filteredMenuList.map((menu) => (
            <option key={menu.menu_id} value={menu.menu_name}>
              {menu.menu_name}
            </option>
          ))}
        </select>
      </div>

      {weightSets.map((value, index) => (
        <WeightSets
          key={index}
          value={value}
          onChange={(next) => handleSetChange(index, next)}
        />
      ))}

      <div className="mt-4 flex items-center justify-center gap-8">
        <button
          type="button"
          onClick={handleRemoveSet}
          className="h-10 w-10 cursor-pointer border-0 bg-white bg-contain bg-center bg-no-repeat p-0"
          style={{ backgroundImage: `url(${minusImg})` }}
          aria-label="セットを減らす"
        />
        <button
          type="button"
          onClick={handleCopy}
          className="h-10 w-10 cursor-pointer border-0 bg-white bg-contain bg-center bg-no-repeat p-0"
          style={{ backgroundImage: `url(${copyImg})` }}
          aria-label="前のセットをコピー"
        />
        <button
          type="button"
          onClick={handleAddSet}
          className="h-10 w-10 cursor-pointer border-0 bg-white bg-contain bg-center bg-no-repeat p-0"
          style={{ backgroundImage: `url(${plusImg})` }}
          aria-label="セットを増やす"
        />
      </div>

      <div className="mt-4">
        <textarea
          className="text-[1rem]"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>

      <div>
        <button
          type="button"
          className="m-[15px] inline-block w-1/4 cursor-pointer rounded-[2cm] border-2 border-[#007fff] bg-[#007fff] px-3 py-[6px] text-center text-[1rem] leading-[1em] text-white transition duration-300"
          onClick={handleSend}
          disabled={isPending}
        >
          {isPending ? '送信中...' : '送信'}
        </button>
      </div>
    </div>
  )
}

export default RecordForm
