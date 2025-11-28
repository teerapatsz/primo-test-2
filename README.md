# TypeScript Merge Sorted Arrays

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Install dependencies:
```bash
npm install
```

### Build the Project
```bash
npm run build
```

### Run Unit Tests
```bash
npm test
```

### Use the Function

After building, you can use the function in Node.js:

```javascript
const { merge } = require('./dist/merge');

const collection_1 = [5, 3, 1];        // Descending
const collection_2 = [2, 4, 6];        // Ascending
const collection_3 = [1, 7, 8];        // Ascending

const result = merge(collection_1, collection_2, collection_3);
console.log(result);  // [1, 1, 2, 3, 4, 5, 6, 7, 8]
```

## License

ISC
