import Button from "./components/Button"
import Button1 from "./components/Button1"

const App = () => {
  // const a=5;
  // const b=3;
  const onclick=()=>{console.log('hello')}
  return (
    <div>
      <Button btnName="click me" fontsize={50} pill={[true,false]} content="red" textcolor="red" backgroundColor="green"/>
  
      {/* if we want to pass objet as prop */}
      <Button1 
      personalInfo={{ name:'salma', age:22}}
      address="thimi"

      borderRadius={{lefttop:5, rightt:10  , leftb:2, rightb:8}}   //object ad prop
      Onclick={onclick}
    onsubmit={(a:number):number=>{return a}}
      />
    
    </div>
  )
}

export default App