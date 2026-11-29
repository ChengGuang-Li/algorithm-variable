import React,{useState} from 'react';
import {products,money,checkout} from './chocolate.mjs';
import './chocolate.css';

function ProductImage({product}){
  const [failed,setFailed]=useState(false);
  return failed?<div className={`chocolate-fallback ${product.id}`} aria-label={product.name}><span>{product.name}</span><span>CHOCOLATE</span></div>:<img src={product.image} alt={`${product.name} chocolate pack`} onError={()=>setFailed(true)}/>;
}
function ValueBox({name,value,type,tone='text',note}){
  return <div className={`value-box ${tone}`}><span className="variable-label">{name}</span><div className="stored-value" key={String(value)}>{value}</div>{type&&<span className="type-stamp">{type}</span>}{note&&<p className="box-note">{note}</p>}</div>;
}
export function CodeBridge({drink}){
  return <div className="code-bridge"><div className="bridge-name"><span>Our label</span><strong>My drink</strong></div><div className="bridge-code"><span>In our program</span><code><b>myDrink</b> = <em>"{drink}"</em></code></div><p>We store the drink’s name as text.</p><div className="bridge-keys"><span><i className="name-key"/> variable name</span><span><i className="value-key"/> current value</span></div></div>;
}
export function TypeLesson({step}){
  return <div className={`type-intro type-intro-${step}`}>
    {(step===0||step===2)&&<div className="type-example"><ValueBox name="firstName" value='"Alex"' type="String"/><p>Text uses quotation marks.</p></div>}
    {(step===1||step===2)&&<div className="type-example"><ValueBox name="age" value={13} type="Integer" tone="number"/><p>A whole number. No quotation marks.</p></div>}
  </div>;
}
export default function ChocolateLesson({step,selected,onSelect,onRetry}){
  const product=products.find(p=>p.id===selected);
  if(step===0)return <div className="chocolate-choice"><div className="product-grid">{products.map(p=><button className={`product-card ${selected===p.id?'chosen':''}`} key={p.id} onClick={()=>onSelect(p.id)} aria-pressed={selected===p.id}><ProductImage product={p}/><strong>{p.name}</strong><span>{money(p.price)}</span><span className="product-selection">{selected===p.id?'Selected':'Choose'}</span></button>)}</div><p className="classroom-price">Classroom simulation · whole-dollar example prices</p></div>;
  if(!product)return null;
  const values=checkout(selected);
  if(step===4)return <div className="receipt-scene"><div className="receipt-source"><div className="receipt-variable"><code>productName</code><strong>"{values.productName}"</strong><span className="receipt-type">String</span></div><div className="receipt-variable"><code>price</code><strong>{values.price}</strong><span className="receipt-type">Integer</span></div></div><div className="printer"><div className="printer-top"><span>CLASSROOM CHECKOUT</span><span className="printer-light"/></div><div className="printer-slot"/><div className="receipt-window"><article className="receipt"><h2>YOUR RECEIPT</h2><p className="receipt-product">{values.productName}</p><dl><div className="receipt-total"><dt>PRICE</dt><dd>{money(values.price)}</dd></div></dl><p className="receipt-thanks">Saved values. Useful output.</p><div className="receipt-barcode" aria-hidden="true"/></article></div><button className="retry-checkout" onClick={event=>{event.stopPropagation();onRetry()}}>Choose another chocolate</button></div></div>;
  if(step===3)return <div className="two-stored-values"><ValueBox name="productName" value={`"${product.name}"`} type="String"/><ValueBox name="price" value={product.price} type="Integer" tone="number"/></div>;
  return <div className={`checkout-demo shop-step-${step}`}><div className="chosen-product"><ProductImage key={product.id} product={product}/><span>{product.name}</span></div><div className="checkout-information">
    {step===1?<ValueBox name="productName" value={`"${product.name}"`} type="String"/>:<ValueBox name="price" value={product.price} tone="number" type="Integer"/>}
  </div></div>;
}
