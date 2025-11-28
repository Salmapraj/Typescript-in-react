import React from "react";

type Color=  "red" |"blue"|"green";

type ButtonProps = {
  btnName: string;
  // content:"red"|'blue'|'green';//uinion type
  // textColor: "red" |"blue"|"green";
  content: Color;
  backgroundColor:Color;
  textcolor?:Color;
  fontsize?: number;
  pill: boolean[]; //array
};

const Button = ({ btnName,  pill ,content,fontsize,backgroundColor,textcolor}: ButtonProps) => {
  //props is basically an object aslo you can define interface and pass in the obje
  // const bt = props.btnName

btnName.toUpperCase() //we can change the types
  return (
    <div>
      {pill ? (
        <button className={`text-3xl bg-blue-500`}>
          {btnName}
          {/* {fontsize}{" "} */}
        </button>
      ) : (
        <h2>false button</h2>
      )}

      <button style={{fontSize:fontsize, backgroundColor,color:textcolor}}>{content}</button>
    </div>
  );
};

export default Button;
