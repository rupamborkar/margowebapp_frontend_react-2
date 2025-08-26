export default function Button({ children, kind = 'default', ...rest }) {
  const className = kind === 'ghost'
    ? 'btn'
    : 'btn'
  return (
    <button className={className} {...rest}>{children}</button>
  )
}



