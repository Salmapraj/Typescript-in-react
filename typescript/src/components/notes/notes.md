- type (or interface) in TypeScript defines what is allowed to go into your props.
  -Think of it like this:

👉 TypeScript type = rules for your props
👉 React component = function that receives those props
👉 TypeScript checks if you pass the correct values

✅ 1. What is children in React?

children is a special prop that represents any JSX inside a component.

Example:

<Wrapper>
  <h1>Hello</h1>
  <button>Click</button>
</Wrapper>

Everything inside <Wrapper> ... </Wrapper> becomes the children prop.

✅ 2. How to Type children in TypeScript?

There are two common ways:

✔️ Option 1: Use React.ReactNode (recommended)
type WrapperProps = {
children: React.ReactNode;
};

ReactNode accepts any renderable content, including:

string

number

JSX elements

React components

null, undefined

arrays of JSX

fragments

boolean

portals

So it’s the most flexible type for children.

✔️ Option 2: Use React.FC (auto includes children)
const Wrapper: React.FC = ({ children }) => {
return <div>{children}</div>;
};

⚠️ But many teams avoid React.FC because:

It implicitly adds children

It adds unused props like propTypes and defaultProps

So using manual types is cleaner.

✅ 3. Full Example
Wrapper.tsx
type WrapperProps = {
children: React.ReactNode;
};

const Wrapper = ({ children }: WrapperProps) => {
return <div className="p-4 border">{children}</div>;
};

export default Wrapper;

App.tsx
<Wrapper>

  <h1>Hello Salma</h1>
  <p>Welcome to React TypeScript</p>
</Wrapper>

✔️ Valid
✔️ Type-safe
✔️ Works with anything

🎯 Why React.ReactNode?

Because it allows:

<Wrapper>
  Hello
  <span>World</span>
  {2 + 3}
  {condition && <p>Visible</p>}
  <>
    <h1>Fragment</h1>
  </>
</Wrapper>

All of these are valid ReactNode.

❌ What NOT to use
Don’t use JSX.Element for children (too strict)
type Props = {
children: JSX.Element; // ❌ fails for strings, numbers, arrays
};

This breaks:

<Wrapper>Hello</Wrapper> // ❌ string not accepted
<Wrapper>5</Wrapper> // ❌ number not accepted
<Wrapper><><p>Hi</p></></Wrapper> // ❌ fragment not accepted

🧠 Summary Table




✅ What is a JSX Element?

A JSX element is what you get when you write code like:

<h1>Hello</h1>


or

<div className="box"></div>


or

<MyComponent />


Under the hood, this becomes something like:

React.createElement("h1", null, "Hello")


That returned object is a JSX.Element.

🧠 Definition (Simple)

A JSX.Element = one single UI element created by JSX.

Not a string.
Not a number.
Not an array.
Not a fragment.
Not a boolean.

Just one JSX thing.

🔥 Example of JSX Elements
const element1 = <h1>Hello</h1>;     // JSX.Element  
const element2 = <div></div>;         // JSX.Element  
const element3 = <Button />;          // JSX.Element  

❌ NOT JSX.Element

These are not JSX.Element:

"Hello"              // string
123                  // number
null
undefined
true/false           // boolean
["a", <p>hi</p>]     // array
<>Fragment</>        // fragment (not JSX.Element)


###react.componentPropswithoutRef
1. What does it do?
If you write:
type ButtonProps = React.ComponentPropsWithoutRef<'button'>;


ButtonProps becomes all the default props of <button>, such as:

onClick

disabled

type

children

className

But it does NOT include ref.