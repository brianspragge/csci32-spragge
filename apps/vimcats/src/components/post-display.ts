const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

const avatarStyles = [
  'bg-deep-crimson-100 text-deep-crimson-700',
  'bg-baltic-blue-100 text-baltic-blue-700',
  'bg-olive-leaf-100 text-olive-leaf-700',
]

const fallbackAvatarStyle = 'bg-sand-dune-100 text-sand-dune-700'

export function formatPostDate(iso: string) {
  return dateFormatter.format(new Date(iso))
}

export function authorInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
}

export function authorAvatarStyle(name: string) {
  const total = Array.from(name).reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return avatarStyles[total % avatarStyles.length] ?? fallbackAvatarStyle
}
