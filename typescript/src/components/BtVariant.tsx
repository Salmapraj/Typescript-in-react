type ButtonVariant={
    variant:"primary"| "secondary"
} 


function BtVariant({variant}:ButtonVariant) {
  return (
    <div>{variant}</div>
  )
}

export default BtVariant