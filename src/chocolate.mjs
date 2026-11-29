// User-provided classroom prices; not a live Coles price feed.
export const products = [
  {id:'ferrero',name:'Ferrero',price:35,image:'/chocolate/ferrero.jpg'},
  {id:'cadbury',name:'Cadbury',price:15,image:'/chocolate/cadbury.jpg'},
  {id:'toblerone',name:'Toblerone',price:20,image:'/chocolate/toblerone.jpg'},
];
export const money = amount => '$' + amount;
export function checkout(productId){
  const product=products.find(p=>p.id===productId);
  if(!product)throw new Error('Choose a chocolate.');
  return {productName:product.name,price:product.price};
}
