import { useNavigate } from "react-router-dom"
import homeImg from "../assets/home.png"
import recordImg from "../assets/record.png"
import referenceImg from "../assets/reference.png"
import searchImg from "../assets/search.png"

export const Footer = () => {
  const navigate = useNavigate()

  return (
    <footer className="flex justify-around border-t border-black/20 bg-[#df5656] pt-[2px]">
      <button
        onClick={() => navigate('/training-home')}
        className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none appearance-none"
      >
        <img
          src={homeImg}
          alt=""
          className="m-auto h-[30px] w-[30px] border-0 object-contain"
        />
        <span className="text-[10px] text-white">ホーム</span>
      </button>

      <button
        onClick={() => navigate('/training-record')}
        className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none appearance-none"
      >
        <img
          src={recordImg}
          alt=""
          className="m-auto h-[30px] w-[30px] border-0 object-contain"
        />
        <span className="text-[10px] text-white">記録</span>
      </button>

      <button
        onClick={() => navigate('/training-reference')}
        className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none appearance-none"
      >
        <img
          src={referenceImg}
          alt=""
          className="m-auto h-[30px] w-[30px] border-0 object-contain"
        />
        <span className="text-[10px] text-white">記録一覧</span>
      </button>

      <button
        onClick={() => navigate('/training-search')}
        className="flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 font-[inherit] text-inherit outline-none appearance-none"
      >
        <img
          src={searchImg}
          alt=""
          className="m-auto h-[30px] w-[30px] border-0 object-contain"
        />
        <span className="text-[10px] text-white">検索</span>
      </button>
    </footer>
  )
}

export default Footer
