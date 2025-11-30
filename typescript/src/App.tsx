import BtVariant from "./components/BtVariant";
import Button from "./components/Button";
import Button1 from "./components/Button1";
import Button3 from "./components/Button3";
import Button4 from "./components/Button4";
import Button5 from "./components/Button5";
const App = () => {
  const onclick = () => {
    console.log("hello");
  };
  const onincrease = (value: number) => {
    console.log(value);
  };
  const add = (x: number, y: number) => {
    return x + y;
  };
  return (
    <div>
      <Button
        btnName="click me"
        fontsize={50}
        pill={[true, false]}
        content="red"
        textcolor="red"
        backgroundColor="green"
      />

      {/* if we want to pass objet as prop */}
      <Button1
        personalInfo={{ name: "salma", age: 22 }}
        address="thimi"
        borderRadius={{ lefttop: 5, rightt: 10, leftb: 2, rightb: 8 }} //object ad prop
        Onclick={onclick}
        onsubmit={(a: number): number => {
          return a;
        }}
      />

      <Button3
        select={() => {
          alert("heloo");
        }}
        height={25}
        length={53}
        increase={onincrease}
        calculate={add}
        size="md"
      />

      {/* Everything inside <Button> ... </Button> becomes the children prop.<Button4> */}

      <Button4>
        <h1>hello</h1>
        Click me!!!
      </Button4>

      <Button5
        type="submit"
        onClick={() => alert("hi")}
        className="p-2 bg-gray-700 text-white"
      >
        Click me
      </Button5>
      <BtVariant variant="primary" />
    </div>
  );
};

export default App;
