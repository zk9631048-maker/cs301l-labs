# lab11-profiles

A responsive **Developer Profiles** web application built with **React** and **Vite** for **CS-301L (Full Stack Web Development — Lab 11)**. It demonstrates JSX expressions, functional components, props (including defaults, `children`, and callback handlers), CSS Modules, inline styles, and a responsive CSS Grid layout.

## How to Run

### Development Server
Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
Production Build & Preview
Build the application for production and preview it locally:

Bash
npm run build
npm run preview
Component Tree
Plaintext
App
├── Header
├── About Me (JSX section in App)
├── ProfileList
│   └── ProfileCard (key={profile.id}, optional children)
│       └── SkillList
│           └── SkillBadge
└── Footer
Reflection Questions
1. What is JSX, and why can the browser not run it directly?
JSX is a JavaScript syntax extension that allows writing HTML-like UI markup directly within JavaScript code. Browsers only execute standard JavaScript, so build tools like Vite/Babel transpile JSX into standard JavaScript function calls (jsx / React.createElement) before execution.

2. Why must a component start with a capital letter, and why can it return only one root element?
Starting a component name with a capital letter tells React to treat it as a custom component function rather than a built-in HTML tag (such as <div> or <header>). A component function returns a single value or element tree, so sibling elements are wrapped in one parent container or a Fragment (<>...</>).

3. What is the difference between a prop and a normal variable? Why must a component never change its props?
Props are inputs passed from a parent component into a child component, whereas normal variables are local variables scoped inside a function. Components must treat props as read-only (immutable) so data flow remains predictable and mutating props does not cause inconsistent UI updates or side effects.

4. Why does every item in a map() list need a key, and why is the array index a poor key when items can be reordered?
A key helps React identify list items across renders so DOM updates remain accurate and efficient. When items are reordered, inserted, or removed, array indices shift positions and map to different items, which can cause UI mismatches and state/rendering bugs.

5. When would you choose a CSS Module, and when an inline style?
CSS Modules are best for scoped, reusable component styling, layout rules, media queries, and pseudo-classes like :hover or :focus. Inline styles are useful for dynamic values computed at runtime, such as a dynamic width percentage (${level}%) or a colour passed through props.