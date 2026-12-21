const base = 'cursor-pointer rounded-md font-semibold'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border border-stone-300 bg-white text-stone-600 hover:bg-stone-100',
  danger: 'border border-red-200 bg-white text-red-700 hover:bg-red-50',
  ghost: 'text-stone-600 hover:bg-stone-200/70',
  ghostDanger: 'text-red-600 hover:bg-red-50',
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