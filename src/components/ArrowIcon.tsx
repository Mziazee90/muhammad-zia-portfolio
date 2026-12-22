interface ArrowIconProps {
  direction?: 'right' | 'up-right' | 'down'
  className?: string
}

export function ArrowIcon({
  direction = 'up-right',
  className,
}: ArrowIconProps) {
  const common = {
    className,
    viewBox: '0 0 20 20',
    fill: 'none',
    'aria-hidden': true as const,
  }

  if (direction === 'down') {
    return (
      <svg {...common}>
        <path d="M10 3.5v12M5.5 11l4.5 4.5 4.5-4.5" />
      </svg>
    )
  }

  if (direction === 'right') {
    return (
      <svg {...common}>
        <path d="M3.5 10h12M11 5.5l4.5 4.5-4.5 4.5" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  )
}
