import React from 'react';
import './naming-reference.css';
const groups=[
 ['Do not use: reserved words','These cannot be variable names.','break case catch class const continue debugger default delete do else enum export extends false finally for function if import in instanceof new null return super switch this throw true try typeof var void while with'],
 ['Also avoid: restricted in some contexts','Restricted in strict mode, modules or particular declarations. eval and arguments are not keywords, but strict mode restricts them.','arguments await eval implements interface let package private protected public static yield'],
 ['Avoid existing JavaScript names','Built-in, global or property names — not reserved keywords. Choose your own meaningful names.','Array Date hasOwnProperty Infinity isFinite isNaN isPrototypeOf length Math name NaN Number Object prototype String toString undefined valueOf'],
 ['Older textbook list','Reserved by older JavaScript standards; not reserved words in modern JavaScript.','abstract boolean byte char double final float goto int long native short synchronized throws transient volatile']
];
export default function NamingReference(){return <section className="naming-reference" aria-label="JavaScript variable naming reference">
 <div className="naming-rules"><p><strong>Do not start with a number.</strong> <code>price2</code> ✓ <code>2price</code> ✕</p><p><strong>No spaces or hyphens.</strong> Use <code>productName</code> or <code>product_name</code>.</p><p>For this lesson, use letters, digits and <code>_</code>. JavaScript also allows <code>$</code>. Names are case-sensitive.</p></div>
 <div className="word-groups">{groups.map(([title,note,words],i)=><section className={`word-group group-${i}`} key={title}><h2>{title}</h2><p>{note}</p><div className="word-list">{words.split(' ').map(word=><code key={word}>{word}</code>)}</div></section>)}</div>
 <p className="naming-source">Reference: <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#keywords" target="_blank" rel="noreferrer">MDN JavaScript lexical grammar</a> · Use this as a reference — no need to memorise the list.</p>
 </section>}
