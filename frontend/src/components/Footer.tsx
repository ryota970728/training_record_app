import { useLocation, useNavigate } from "react-router-dom"
import { DocumentIcon, EditIcon, HomeIcon, SearchIcon } from "./Icons"

export const Footer = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const items = [
    { path: '/training-home', label: 'ホーム', icon: HomeIcon },
    { path: '/training-record', label: '記録', icon: EditIcon },
    { path: '/training-reference', label: '記録一覧', icon: DocumentIcon },
    { path: '/training-search', label: '検索', icon: SearchIcon },
  ]

  return (
    <footer className="flex h-full justify-around rounded-3xl bg-white/95">
      {items.map((item) => {
        const isActive = pathname === item.path
        const Icon = item.icon

        return (
          <div className="my-auto" key={item.path}>
            <button
              onClick={() => navigate(item.path)}
              aria-current={isActive ? 'page' : undefined}
              className="flex h-13 w-18 cursor-pointer items-center justify-center border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none appearance-none"
            >
              <span className={`flex h-12 w-17 flex-col items-center justify-center rounded-[26px] transition-colors ${
                isActive ? 'bg-[#e5e5e5]' : 'bg-transparent'
              }`}>
                <Icon className={`h-7 w-7 ${isActive ? 'text-[#df5656]' : 'text-black'}`} />
                <span className={`text-[10px] font-bold ${isActive ? 'text-[#df5656]' : 'text-black'}`}>
                  {item.label}
                </span>
              </span>
            </button>
          </div>
        )
      })}
    </footer>
  )
}

export default Footer
