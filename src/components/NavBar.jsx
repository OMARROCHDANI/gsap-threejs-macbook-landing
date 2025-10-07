import { navLinks } from "../constants";
const NavBar = () => {
  return (
    <header>
      <nav>
        <img src="/logo.svg" alt="Apple Logo" />
        {/* common use of maps is
Changing data format
Generating HTML lists
Extracting values from objects
Creating components in React (array.map(...) to render items) */}
        <ul>
          {navLinks.map(({ label }) => (
            <li key={label}>
              <a href={label}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="flex-center gap-3">
          <button>
            <img src="search.svg" alt="Search" />
          </button>
          <button>
            <img src="cart.svg" alt="Cart" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;

// // Excellent thinking 👏 — this question shows you’re really understanding how React + JavaScript work together.

// Let’s break it down clearly 👇

// 🧠 Your question in simple terms:

// If I’m just showing a list like “Store, Mac, iPhone…”,
// why use .map() instead of just writing a normal array or HTML list manually?

// 🔹 Option 1 — Hardcoded list (no .map)

// You could absolutely write this:

// <ul>
//   <li>Store</li>
//   <li>Mac</li>
//   <li>iPhone</li>
//   <li>Watch</li>
//   <li>Vision</li>
//   <li>AirPods</li>
// </ul>

// ✅ Works fine.
// ❌ But not flexible.

// If tomorrow you want to:

// Add a new item

// Fetch items from a database or API

// Translate labels

// Render a list of products, users, posts...

// You’d have to manually edit the HTML every time.

// 🔹 Option 2 — Use .map() on an array
// const items = [
//   { label: "Store" },
//   { label: "Mac" },
//   { label: "iPhone" },
//   { label: "Watch" },
//   { label: "Vision" },
//   { label: "AirPods" },
// ];

// <ul>
//   {items.map(({ label }) => (
//     <li key={label}>{label}</li>
//   ))}
// </ul>

// ✅ Much more dynamic and scalable.

// You can add or remove items by just updating the array.

// You can generate the list based on API data, user input, or conditions.

// It’s the same pattern used everywhere in React (lists of posts, products, etc.).

// 💡 Example: Imagine this changes in the future
// const products = await fetch("/api/products").then(r => r.json());

// Now you can still use:

// {products.map(product => <li key={product.id}>{product.name}</li>)}

// If you had written the list manually — that would be impossible.

// ✅ Summary
// Method	Pros	Cons
// Hardcoded list	Simple for static content	Not reusable, not dynamic
// .map() on array	Dynamic, reusable, works with data	Slightly more code to set up

// So:
// 👉 If the list never changes, hardcoding is okay.
// 👉 If it might change or come from data, .map() is the professional way.
