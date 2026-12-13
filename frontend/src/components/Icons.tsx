import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const iconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 48 48',
  fill: 'currentColor',
  'aria-hidden': true,
} satisfies IconProps

export const HomeIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M39.5,43h-9c-1.381,0-2.5-1.119-2.5-2.5v-9c0-1.105-0.895-2-2-2h-4c-1.105,0-2,0.895-2,2v9c0,1.381-1.119,2.5-2.5,2.5h-9 C7.119,43,6,41.881,6,40.5V21.413c0-2.299,1.054-4.471,2.859-5.893L23.071,4.321c0.545-0.428,1.313-0.428,1.857,0L39.142,15.52 C40.947,16.942,42,19.113,42,21.411V40.5C42,41.881,40.881,43,39.5,43z" />
  </svg>
)

export const EditIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M38.657 18.536l2.44-2.44c2.534-2.534 2.534-6.658 0-9.193-1.227-1.226-2.858-1.9-4.597-1.9s-3.371.675-4.597 1.901l-2.439 2.439L38.657 18.536zM27.343 11.464L9.274 29.533c-.385.385-.678.86-.848 1.375L5.076 41.029c-.179.538-.038 1.131.363 1.532C5.726 42.847 6.108 43 6.5 43c.158 0 .317-.025.472-.076l10.118-3.351c.517-.17.993-.463 1.378-.849l18.068-18.068L27.343 11.464z" />
  </svg>
)

export const DocumentIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M12.5 4C10.019 4 8 6.019 8 8.5v31C8 41.981 10.019 44 12.5 44h23c2.481 0 4.5-2.019 4.5-4.5V20H28.5A4.5 4.5 0 0124 15.5V4H12.5zm14.5.879V15.5A1.5 1.5 0 0028.5 17h10.621L27 4.879zM17.5 25h13a1.5 1.5 0 010 3h-13a1.5 1.5 0 010-3zm-.01 7h8.996a1.5 1.5 0 010 3h-8.996a1.5 1.5 0 010-3z" />
  </svg>
)

export const SearchIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M20.5 6C12.516 6 6 12.516 6 20.5S12.516 35 20.5 35c3.273 0 6.289-1.107 8.721-2.949l9.365 9.363a2 2 0 102.828-2.828l-9.363-9.365A14.43 14.43 0 0035 20.5C35 12.516 28.484 6 20.5 6zm0 4C26.323 10 31 14.677 31 20.5S26.323 31 20.5 31 10 26.323 10 20.5 14.677 10 20.5 10z" />
  </svg>
)

export const PlayIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M11.5 4.2C8.8 2.7 7 4.4 7 7.5v33c0 3.1 2.3 4.5 5 3l28-16.5c3-1.8 3-4.2 0-6L11.5 4.2z" />
  </svg>
)

export const PlusIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M24 4C12.972 4 4 12.972 4 24s8.972 20 20 20 20-8.972 20-20S35.028 4 24 4zm8.5 21.5h-7v7a1.5 1.5 0 01-3 0v-7h-7a1.5 1.5 0 010-3h7v-7a1.5 1.5 0 013 0v7h7a1.5 1.5 0 010 3z" />
  </svg>
)

export const CopyIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <rect x="15" y="15" width="23" height="23" rx="2" />
    <path d="M33 15V10a3 3 0 00-3-3H12a3 3 0 00-3 3v18a3 3 0 003 3h3" />
  </svg>
)

export const MinusIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M24 4C12.972 4 4 12.972 4 24s8.972 20 20 20 20-8.972 20-20S35.028 4 24 4zm8.5 21.5h-17a1.5 1.5 0 010-3h17a1.5 1.5 0 010 3z" />
  </svg>
)

export const MenuIcon = (props: IconProps) => (
  <svg {...iconProps} {...props}>
    <path d="M6 9a2 2 0 000 4h36a2 2 0 000-4H6zm0 13a2 2 0 000 4h36a2 2 0 000-4H6zm0 13a2 2 0 000 4h36a2 2 0 000-4H6z" />
  </svg>
)

export const CloseIcon = (props: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    aria-hidden="true"
    {...props}
  >
    <line x1="8.5" y1="8.5" x2="39.5" y2="39.5" />
    <line x1="39.5" y1="8.5" x2="8.5" y2="39.5" />
  </svg>
)
