const base = 'cursor-pointer rounded-md font-semibold'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border border-line bg-surface text-brand-dark hover:bg-accent/20',
  danger:
    'border border-brand/30 bg-surface text-brand hover:bg-brand/10',
  ghost: 'text-brand-dark hover:bg-accent/20',
  ghostDanger: 'text-brand hover:bg-brand/10',
}

const sizes = {
  md: 'px-[18px] py-2.5',
  sm: 'px-3 py-1.5 text-sm',
}

function Button({ variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}

export default Button