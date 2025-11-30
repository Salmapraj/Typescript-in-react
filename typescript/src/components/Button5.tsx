type ButtonProps= React.ComponentPropsWithoutRef<'button'>

// ButtonProps becomes all the default props of <button>, such as:
// onClick
// disabled
// type
// children
// className
// But it does NOT include ref.



function Button5({...rest}:ButtonProps) {
  return (
    <div>
      <button {...rest} className={rest.className}>{rest.children}</button>
    </div>
  )
}

export default Button5