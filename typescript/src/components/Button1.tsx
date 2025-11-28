import React from 'react'

type UserInfo ={
    name:string;
    age:number;
}

type Namprop={
    // personalInfo:{
    //     name:string;
    //     age: number
    // };      
    // insetead of writin objects like this we can also do this

    personalInfo: UserInfo;
    address:string;
    borderRadius:Record<string,number>  //key:string ,value:number if same type all valueshave
    Onclick:()=>void//functtion prop beacuse it doesnt havea return
    onsubmit:(a:number)=>number;//number as return type
}

function Button1({personalInfo,address,Onclick,onsubmit}:Namprop) {
  return (
    <div>
<p>{personalInfo.name}</p>
<p>{personalInfo.age}</p>
<p>{address}</p>

<button onClick={Onclick}>submit</button>
<button >display num:{onsubmit(5)}</button>
    </div>
  )
}

export default Button1