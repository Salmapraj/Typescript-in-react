✅ Variants (Simple Explanation)

A variant simply means:

👉 Different allowed options
👉 Different versions of something
👉 Different shapes/types that one variable can have

Variants are created using union types.

✅ Example 1: Simple Variant
type Color = "red" | "blue" | "green";

Here Color has 3 variants:

"red"

"blue"

"green"

You can only use these.

✅ Example 2: Variant in a Component
type ButtonVariant = "primary" | "secondary";

Usage:

<Button variant="primary" />

This is a variant — a specific allowed option.

✅ Example 3: Object Variants (Different Shapes)
type Shape =
| { type: "circle"; radius: number }
| { type: "square"; size: number };

Here we have two variants of Shape:

Variant 1:
{ type: "circle"; radius: number }

Variant 2:
{ type: "square"; size: number }

🎯 SIMPLE DEFINITION
Variant = Different possible types a value can be.

Just like giving choices.
