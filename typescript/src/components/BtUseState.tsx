import { useState } from "react"

type User={
    name:string;
    age:number;
}

function BtUseState() {
const [count,setCount]=useState(0)
const [text,setText]=useState('')
const [user,setUser]= useState<User | null>(null)  //for object intially we assumenull because value maybe filled after api 
// to fix hat itis object we definedd it
const name = user?.name;
  return (
    <div>

        <p>{count}</p>
    </div>
  )
}

export default BtUseState