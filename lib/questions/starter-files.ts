import type { CodingQuestion } from "@/lib/questions/types";
import { withReactSpaShadcnFiles } from "@/lib/questions/react-spa-shadcn-files";
import type { WebContainer } from "@webcontainer/api";

type StarterFileSpec = { path: string; content: string };
type StarterEntry = StarterFileSpec | { files: StarterFileSpec[] };

const STARTER_FILES: Record<string, StarterEntry> = {
  "map-full-names": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe' },
  { firstName: 'John', lastName: 'Smith' }
];

function getFullNames(users) {
  // your code here
}

console.log(getFullNames(users));
`,
  },
  "filter-adults": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function getAdultUsers(users) {
  // your code here
}

console.log(getAdultUsers(users));
`,
  },
  "reduce-total-age": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function getTotalAge(users) {
  // your code here
}

console.log(getTotalAge(users));
`,
  },

  // --- Core tier ---
  "sort-by-age": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function sortUsersByAge(users) {
  // your code here
}

console.log(sortUsersByAge(users));
`,
  },
  "find-first-minor": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function findFirstMinor(users) {
  // your code here
}

console.log(findFirstMinor(users));
`,
  },
  "find-index-first-minor": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function findFirstMinorIndex(users) {
  // your code here
}

console.log(findFirstMinorIndex(users));
`,
  },
  "some-has-minor": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function hasMinor(users) {
  // your code here
}

console.log(hasMinor(users));
`,
  },
  "every-all-adults": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function allAdults(users) {
  // your code here
}

console.log(allAdults(users));
`,
  },
  "includes-has-admin": {
    path: "solution.js",
    content: `const roles = ['editor', 'viewer', 'admin'];

function hasAdmin(roles) {
  // your code here
}

console.log(hasAdmin(roles));
`,
  },

  // --- Math builtins ---
  "math-max-age": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function getMaxAge(users) {
  // your code here
}

console.log(getMaxAge(users));
`,
  },
  "math-min-age": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function getMinAge(users) {
  // your code here
}

console.log(getMinAge(users));
`,
  },

  // --- Extended tier ---
  "reduce-oldest-user": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function getOldestUser(users) {
  // your code here
}

console.log(getOldestUser(users));
`,
  },
  "reduce-group-by-adult-status": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function groupByAdultStatus(users) {
  // your code here
}

console.log(groupByAdultStatus(users));
`,
  },
  "reduce-frequency-last-names": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Doe', age: 30 }
];

function countLastNames(users) {
  // your code here
}

console.log(countLastNames(users));
`,
  },
  "flatmap-all-tags": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', tags: ['admin', 'editor'] },
  { firstName: 'John', tags: ['viewer'] }
];

function getAllTags(users) {
  // your code here
}

console.log(getAllTags(users));
`,
  },

  // --- Advanced tier ---
  "set-unique-last-names": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Doe', age: 30 }
];

function getUniqueLastNames(users) {
  // your code here
}

console.log(getUniqueLastNames(users));
`,
  },
  "chain-adult-full-names": {
    path: "solution.js",
    content: `const users = [
  { firstName: 'Jane', lastName: 'Doe', age: 25 },
  { firstName: 'John', lastName: 'Smith', age: 17 },
  { firstName: 'Bob', lastName: 'Brown', age: 30 }
];

function getAdultFullNames(users) {
  // your code here
}

console.log(getAdultFullNames(users));
`,
  },
  "object-entries-high-scores": {
    path: "solution.js",
    content: `const scores = { Jane: 85, John: 72, Bob: 91 };

function getHighScorers(scores) {
  // your code here
}

console.log(getHighScorers(scores));
`,
  },
  "closure-create-counter": {
    path: "solution.js",
    content: `function createCounter(start) {
  // your code here
}

const counterA = createCounter(10);
const counterB = createCounter(0);
counterA();
counterA();
counterB();
console.log(JSON.stringify([counterA(), counterB(), counterB()]));
`,
  },
  "curry-generic": {
    path: "solution.js",
    content: `function add(a, b, c) {
  return a + b + c;
}

function curry(fn) {
  // your code here
}

const curriedAdd = curry(add);
console.log(JSON.stringify([
  curriedAdd(1)(2)(3),
  curriedAdd(1, 2)(3),
  curriedAdd(1)(2, 3),
  typeof curriedAdd(1),
  typeof curriedAdd(1)(2),
]));
`,
  },

  "react-use-state": {
    files: [
      {
        path: "my-app/src/App.jsx",
        content: `import { useState } from 'react';

export default function App() {
  // your code here
  return (
    <div>
      {/* add a button and count display */}
    </div>
  );
}
`,
      },
    ],
  },
  "react-use-effect": {
    files: [
      {
        path: "my-app/src/App.jsx",
        content: `import { useEffect } from 'react';

export default function App() {
  // your code here
  return <div>Quiz App</div>;
}
`,
      },
    ],
  },
  "react-use-ref": {
    files: [
      {
        path: "my-app/src/App.jsx",
        content: `import { useRef } from 'react';

export default function App() {
  // your code here
  return (
    <div>
      {/* add a text input and a Focus button */}
    </div>
  );
}
`,
      },
    ],
  },
  "react-use-context": {
    files: [
      {
        path: "my-app/src/App.jsx",
        content: `import { createContext, useContext, useState } from 'react';

// your code here

export default function App() {
  return (
    <div>
      {/* wrap with a theme context provider and toggle button */}
      {/* background element should reflect the current theme */}
    </div>
  );
}
`,
      },
    ],
  },
  "react-use-reducer": {
    files: [
      {
        path: "my-app/src/App.jsx",
        content: `import { useReducer } from 'react';

// your code here — define a reducer with increment, decrement, and reset actions

export default function App() {
  return (
    <div>
      {/* add buttons and display the count */}
    </div>
  );
}
`,
      },
    ],
  },

  "react-spa-category-fetch-products": {
    files: withReactSpaShadcnFiles([
      {
        path: "my-app/src/App.jsx",
        content: `import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const API_URL = 'https://dummyjson.com/products?limit=100';

export default function App() {
  // track products, loading, and error with useState
  // fetch products in useEffect on mount
  // show loading, error (with Retry), or map products to shadcn Cards with thumbnail, title, and price

  return (
    <div className="page">
      {/* your code here */}
    </div>
  );
}
`,
      },
    ]),
  },

  "react-spa-category-filter-sort": {
    files: withReactSpaShadcnFiles([
      {
        path: "my-app/src/App.jsx",
        content: `import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const API_URL = 'https://dummyjson.com/products?limit=100';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        if (!cancelled) setProducts(data.products);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  if (loading) {
    return <div data-testid="loading">Loading products…</div>;
  }

  if (error) {
    return (
      <div data-testid="error">
        <p>{error}</p>
        <button type="button" onClick={() => setRetryCount((c) => c + 1)}>
          Retry
        </button>
      </div>
    );
  }

  // Add category dropdown, search input, sort dropdown
  // filter and sort products, map to shadcn Cards, show empty state when none match

  return (
    <div className="page">
      {/* your filter/sort controls and product card grid here */}
    </div>
  );
}
`,
      },
    ]),
  },

  "react-spa-category-summary": {
    files: withReactSpaShadcnFiles([
      {
        path: "my-app/src/App.jsx",
        content: `import { useEffect, useMemo, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const API_URL = 'https://dummyjson.com/products?limit=100';
const PAGE_SIZE = 12;

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('price-asc');

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        if (!cancelled) setProducts(data.products);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const categories = useMemo(
    () => ['All', ...new Set(products.map((p) => p.category))],
    [products],
  );

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === 'All' || product.category === category;
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    return [...result].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.rating - a.rating;
    });
  }, [products, category, search, sortBy]);

  if (loading) {
    return <div data-testid="loading">Loading products…</div>;
  }

  if (error) {
    return (
      <div data-testid="error">
        <p>{error}</p>
        <button type="button" onClick={() => setRetryCount((c) => c + 1)}>
          Retry
        </button>
      </div>
    );
  }

  // Add min-price input with validation, reduce summary, pagination, and shadcn product cards

  return (
    <div className="page">
      <select
        data-testid="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <input
        data-testid="search-input"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products"
      />

      <select
        data-testid="sort-select"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
      >
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating-desc">Rating: high to low</option>
      </select>

      {/* add summary-value, min-price-input, pagination, empty state, and Card grid */}
    </div>
  );
}
`,
      },
    ]),
  },
};

function getStarterFileSpecs(entry: StarterEntry): StarterFileSpec[] {
  if ("files" in entry) {
    return entry.files;
  }
  return [entry];
}

async function ensureParentDir(
  webcontainer: WebContainer,
  filePath: string,
): Promise<void> {
  const parts = filePath.split("/");
  if (parts.length <= 1) return;
  const dir = parts.slice(0, -1).join("/");
  await webcontainer.fs.mkdir(dir, { recursive: true });
}

export async function seedQuestionStarterFile(
  webcontainer: WebContainer,
  question: CodingQuestion,
  options?: { force?: boolean },
): Promise<string | null> {
  const starter = STARTER_FILES[question.id];
  if (!starter) return null;

  const files = getStarterFileSpecs(starter);
  const primaryPath = files[0]?.path ?? null;
  if (!primaryPath) return null;

  if (!options?.force) {
    try {
      await webcontainer.fs.readFile(primaryPath, "utf-8");
      return primaryPath;
    } catch {
      // file does not exist yet
    }
  }

  for (const file of files) {
    await ensureParentDir(webcontainer, file.path);
    await webcontainer.fs.writeFile(file.path, file.content);
  }

  return primaryPath;
}
