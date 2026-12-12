import { useLocation, useNavigate } from "react-router-dom"
import homeImg from "../assets/home.svg"
import recordImg from "../assets/record.svg"
import referenceImg from "../assets/reference.svg"
import searchImg from "../assets/search.svg"

export const Footer = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const items = [
    { path: '/training-home', label: 'ホーム', image: homeImg },
    { path: '/training-record', label: '記録', image: recordImg },
    { path: '/training-reference', label: '記録一覧', image: referenceImg },
    { path: '/training-search', label: '検索', image: searchImg },
  ]

  return (
    <footer className="flex h-full justify-around rounded-3xl border border-black/20 bg-white/70">
      {items.map((item) => {
        const isActive = pathname === item.path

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
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 object-contain"
                  style={{
                    filter: isActive
                      ? 'brightness(0) saturate(100%) invert(41%) sepia(34%) saturate(1684%) hue-rotate(318deg) brightness(96%) contrast(89%)'
                      : undefined,
                  }}
                />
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
