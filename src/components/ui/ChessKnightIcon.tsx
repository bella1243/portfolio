import type { SVGProps } from 'react'

/** Chess knight in the same 24px, 2px-stroke line style as the lucide icons. */
export default function ChessKnightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M5 21h14" />
      <path d="M7 21v-1.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1V21" />
      <path d="M9 18.5c0-2.5 1-4 3-6l-3.5.8-1.8-2.1L11 6l1-3 1.6 2.1c2.9 1 4.4 4.3 4.4 8.4v5" />
      <path d="M12.5 8.5h.01" />
    </svg>
  )
}
