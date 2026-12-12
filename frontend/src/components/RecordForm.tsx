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
import { WeightSets, type WeightSetValue } from './WeightSets'
import { PartMenuSelector } from './PartMenuSelector'
import { PartRadioButton } from './PartRadioButton'

import copyImg from '../assets/copy.png'
import plusImg from '../assets/plus.svg'
import minusImg from '../assets/minus.svg'

export const RecordForm = () => {
  // 部位リスト、メニューリスト
  const { partDataList, menuDataList, submitRecord, isPending } = useTraining()
  // 選択中の部位IDを管理
  const [selectedPartId, setSelectedPartId] = useAtom(selectedPartIdAtom)
  // 選択中のメニュー名を管理
  const [selectedMenuName, setSelectedMenuName] = useAtom(selectedMenuNameAtom)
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
    <div className="mt-5">
      <PartRadioButton
        name="record-part"
        partDataList={partDataList}
        selectedPartId={selectedPartId}
        onChange={(partId) => {
          setSelectedPartId(partId)
          setSelectedMenuName('')
        }}
      />

      <PartMenuSelector
        menuDataList={menuDataList}
        selectedPartId={selectedPartId}
        selectedMenuName={selectedMenuName}
        onMenuChange={setSelectedMenuName}
      />

      <WeightSets weightSets={weightSets} onChange={handleSetChange} />

      <div className="mt-5 flex items-center justify-center gap-8">
        <button
          type="button"
          onClick={handleRemoveSet}
          className="flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-white p-0"
          aria-label="セットを減らす"
        >
          <img
            src={minusImg}
            alt=""
            aria-hidden="true"
            className="h-10 w-10 object-contain"
            style={{
              filter: 'brightness(0) saturate(100%) invert(24%) sepia(88%) saturate(2637%) hue-rotate(342deg) brightness(97%) contrast(95%)',
            }}
          />
        </button>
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
          className="flex h-10 w-10 cursor-pointer items-center justify-center border-0 bg-white p-0"
          aria-label="セットを増やす"
        >
          <img
            src={plusImg}
            alt=""
            aria-hidden="true"
            className="h-10 w-10 object-contain"
            style={{
              filter: 'brightness(0) saturate(100%) invert(61%) sepia(13%) saturate(1830%) hue-rotate(71deg) brightness(95%) contrast(88%)',
            }}
          />
        </button>
      </div>

      <div className="mt-5">
        <textarea
          className="text-[1rem]"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>

      <div>
        <button
          type="button"
          className="m-5 inline-block w-1/3 cursor-pointer rounded-[2cm] border-2 border-[#007fff] bg-[#007fff] px-4 py-2 text-center text-sm leading-[1em] text-white transition duration-300"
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
