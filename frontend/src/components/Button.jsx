function Button({ children, onClick, variant = 'primary', type = 'button' }) {
  const styles = {
    primary: 'bg-amber-700 text-white hover:bg-amber-800',
    dark: 'bg-slate-900 text-white hover:bg-slate-800',
    outline: 'border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition duration-300 ${styles[variant] || styles.primary}`}
    >
      {children}
    </button>
  )
}

export default Button