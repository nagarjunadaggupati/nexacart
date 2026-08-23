export const reviews = [
  { id: 'r1', productId: 'p1', author: 'Rahul Sharma', rating: 5, date: '2026-07-15', title: 'Excellent phone!', review: 'Amazing camera quality and battery life. The S Pen is super useful. Worth every penny.', verified: true, helpful: 234 },
  { id: 'r2', productId: 'p1', author: 'Priya Patel', rating: 4, date: '2026-07-10', title: 'Great but expensive', review: 'Phone is fantastic but the price is steep. Camera could be better in low light.', verified: true, helpful: 89 },
  { id: 'r3', productId: 'p1', author: 'Amit Kumar', rating: 5, date: '2026-06-28', title: 'Best Samsung yet', review: 'Upgraded from S22 Ultra. The titanium build feels premium. Display is gorgeous.', verified: true, helpful: 156 },
  { id: 'r4', productId: 'p2', author: 'Sneha Reddy', rating: 5, date: '2026-07-20', title: 'Perfect iPhone', review: 'The titanium finish is beautiful. Camera zoom is incredible. Best iPhone I have owned.', verified: true, helpful: 312 },
  { id: 'r5', productId: 'p2', author: 'Vikram Singh', rating: 4, date: '2026-07-05', title: 'Premium device', review: 'Amazing build and performance. USB-C is finally here. Battery could be better though.', verified: true, helpful: 78 },
  { id: 'r6', productId: 'p8', author: 'Anjali Gupta', rating: 5, date: '2026-07-18', title: 'Noise cancellation is magic', review: 'The ANC on these is incredible. Blocks out everything. Sound quality is top notch.', verified: true, helpful: 201 },
  { id: 'r7', productId: 'p8', author: 'Karan Mehta', rating: 4, date: '2026-07-12', title: 'Great headphones', review: 'Sound is amazing but the price is high. Comfort is good for long hours of use.', verified: true, helpful: 67 },
  { id: 'r8', productId: 'p17', author: 'Deepak Yadav', rating: 5, date: '2026-07-22', title: 'Most comfortable shoes', review: 'The Air Max cushioning is so comfortable. Perfect for running and daily wear. Highly recommend.', verified: true, helpful: 145 },
  { id: 'r9', productId: 'p17', author: 'Riya Kapoor', rating: 4, date: '2026-07-08', title: 'Good quality', review: 'Shoes are great quality and look amazing. Sizing runs slightly large.', verified: true, helpful: 92 },
  { id: 'r10', productId: 'p5', author: 'Arjun Nair', rating: 5, date: '2026-07-25', title: 'Best laptop ever', review: 'The M3 chip is blazing fast. Battery lasts forever. Perfect for work and light editing.', verified: true, helpful: 189 },
  { id: 'r11', productId: 'p9', author: 'Nisha Verma', rating: 4, date: '2026-07-15', title: 'Value for money', review: 'For this price, the sound quality is impressive. Bass is punchy. Build could be better.', verified: true, helpful: 234 },
  { id: 'r12', productId: 'p25', author: 'Suresh Iyer', rating: 5, date: '2026-07-19', title: 'Healthy cooking made easy', review: 'This air fryer has changed how we cook. Food is crispy with minimal oil. Easy to clean too.', verified: true, helpful: 112 },
];

export const getReviewsByProduct = (productId) => reviews.filter((r) => r.productId === productId);
