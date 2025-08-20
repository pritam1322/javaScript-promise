# Promise-All-Any

Promises We Don't Keep, But JavaScript Does 😉


## Installation

```bash
npm install
```

## Usage

```typescript

//Promise All
Promise.all([promise1, promise2, promise3])
  .then(([result1, result2, result3]) => {
    // All resolved successfully
  })
  .catch(error => {
    // If ANY fails, handle error
  })

// Promise Any
Promise.any([promise1, promise2, promise3])
  .then(result => {
    // First successful result
  })
  .catch(error => {
    // All failed
  });

```

## Contributing

Pull requests are welcome. For major changes, please open an issue first
to discuss what you would like to change.

Please make sure to update tests as appropriate.

## License
