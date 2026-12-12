import type { MenuItem } from '../types/types'

type Props = {
  menuDataList: MenuItem[]
  selectedPartId: number
  selectedMenuName: string
  onMenuChange: (menuName: string) => void
}

export const PartMenuSelector = ({
  menuDataList,
  selectedPartId,
  selectedMenuName,
  onMenuChange,
}: Props) => {
  const filteredMenuList = menuDataList.filter((menu) => menu.part_id === selectedPartId)

  return (
    <div className="mt-5 inline-block">
      <select
        className="px-3 h-6 w-auto text-center text-base rounded-2xl"
        value={selectedMenuName}
        onChange={(event) => onMenuChange(event.target.value)}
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
  )
}
