
type ButtonProp={

select:()=>void; //function with no return type and no paramater
length:number;
height:22|25|28;
increase:(value:number)=>void; //one paramaer
calculate:(a:number,b:number)=>number;
}

type SuperButtonProp=ButtonProp &{
  size :"lg"|"sm"| "md";
}




// incase of interface we use extends keyword
// interface ButtonProp={

// select:()=>void; //function with no return type and no paramater
// length:number;
// height:22|25|28;
// increase:(value:number)=>void; //one paramaer
// calculate:(a:number,b:number)=>number;
// }

// interface SuperButtonProp extends ButtonProp {
//   size :"lg"|"sm"| "md";
// }



function Button3({select,height,increase,calculate,size}:SuperButtonProp) {
  const handleClick=(event:React.MouseEvent<HTMLButtonElement, MouseEvent>)=>{
console.log("mouseclicked")
  }
  
  return (
    <div>

      <button onClick={select} className='p-2 bg-blue-500'>say hello
        <p>{height}</p>
      </button>
        <p>
          {calculate(2,8)}
        </p><p>size:{size}</p>
      <button onClick={()=>increase(5)}>increase</button>


      <button onClick={handleClick}> event handler function</button>
    </div>
  )
}

export default Button3