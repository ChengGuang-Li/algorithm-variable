export const lastReveal=9;
export const revealActions=['Show var','Add the variable name','Show the assignment symbol','Add the value','End the statement','Run the statement','Use an expression','Evaluate the expression','Store the result'];
export function assignmentModel(product,kind,reveal){
 if(!product||!['name','price'].includes(kind)||!Number.isInteger(reveal)||reveal<0||reveal>lastReveal)throw new Error('Invalid assignment demonstration.');
 const isName=kind==='name',name=isName?'productName':'price',literal=isName?JSON.stringify(product.name):String(product.price);
 const expression=isName?`${literal} + " chocolate"`:`${product.price-5} + 5`;
 const expressionResult=isName?product.name+' chocolate':product.price;
 return {name,type:isName?'String':'Integer',literal,expression,expressionResult,
   rhs:reveal>=7?expression:literal,
   stored:reveal===6?isName?product.name:product.price:reveal===9?expressionResult:undefined};
}
