import React from 'react';
import {products} from './chocolate.mjs';
import {assignmentModel,lastReveal} from './assignment.mjs';
import './assignment.css';
export default function AssignmentLesson({kind,selected,reveal}){
 const product=products.find(p=>p.id===selected),m=assignmentModel(product,kind,reveal);
 const explanations=[
  'Reveal one part at a time.',
  'var declares a variable.',
  `${m.name} is the variable name.`,
  '= means: assign the value on the right to the variable on the left.',
  kind==='name'?'Quotation marks make this a String value.':'This whole number is an Integer value.',
  '; ends this statement.',
  'The variable now holds this value.',
  kind==='name'?'+ joins the two strings.':'Calculate the addition first.',
  'The expression produces one value.',
  'Assign the result to the variable.'
 ];
 const tokens=[['keyword','var'],['identifier',m.name],['assign-symbol','='],['rhs',m.rhs],['terminator',';']];
 const displayed= value => typeof value==='string'?JSON.stringify(value):String(value);
 return <section className={`assignment-demo ${kind}`} aria-label={`${m.type} assignment demonstration`}>
   <div className="assignment-product"><img src={product.image} alt={`${product.name} chocolate pack`}/><span>{product.name} · {'$'+product.price}</span><span className="reveal-count">{reveal} / {lastReveal}</span></div>
   <div className="statement-space"><div className="statement-code" aria-label="JavaScript statement">{reveal===0?<span className="code-placeholder">Let’s build the code.</span>:tokens.slice(0,Math.min(reveal,5)).map(([className,text],i)=><span key={className} className={`code-token ${className} ${reveal===i+1?'active-token':''}`}>{text}</span>)}</div></div>
   <p className="assignment-explanation" key={`explain-${reveal}`}>{explanations[reveal]}</p>
   {reveal>=6&&<div className="assignment-flow" key={`flow-${reveal}`}>
     {reveal>=7&&<div className="evaluated-value"><span>{reveal===7?'Expression':'Result'}</span><code>{reveal===7?m.expression:displayed(m.expressionResult)}</code></div>}
     {(reveal===6||reveal===9)&&<div className="assigning-value" aria-hidden="true">{displayed(m.stored)}</div>}
     <div className={`memory-cell ${m.stored!==undefined?'is-stored':''}`}><span className="memory-name">{m.name}</span>{m.stored!==undefined?<strong>{displayed(m.stored)}</strong>:<span className="memory-wait">Waiting for the result</span>}<span className="memory-type">{m.type}</span></div>
   </div>}
 </section>;
}
