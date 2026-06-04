Why SOLID improves maintainability

1.Each class has one job so finding and fixing bugs is easy
   → Don't need to search through thousands of lines

2.Adding new features doesn't break existing code
   → Just create a new class, don't touch old ones

3.Each engineer owns one file independently
   → 100 engineers can work without overwriting each other

4.New engineers can understand one small file easily
   → No need to read entire codebase to understand one feature

5.Code is like LEGO blocks
   → Add, remove, swap any piece without breaking the whole system



Examples in Large Systems :

Amazon:
- OrderService handles only orders
- PaymentService handles only payments
- ShippingService handles only delivery
- Bug in payment? Only PaymentService is affected
- Rest of Amazon works perfectly fine!

Zomato:
- Wanted to add UPI payment
- With SOLID → just created new UPIPayment.js file
- Did not touch existing Stripe or PayPal code
- Zero risk of breaking existing payments!

Netflix: 
- VideoService works with any cloud storage
- Switched from AWS to Google Cloud in one line
- No need to rewrite thousands of lines of code
- Saved months of work
