```ail
node AreaB : fn   level: 3-system
  why   The receipt.   <- Shop
  what
    receiptLine(minor: integer) -> text   — "<kroner> kr"
    examples
      receiptLine(1999) => "19 kr"
  uses  Price
```
