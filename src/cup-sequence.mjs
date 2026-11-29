export const drinks = {
  water: {name:'water',label:'Water',colour:'#78b6d4',light:'#d2edf5',stream:'#9bcde1'},
  orange: {name:'orange juice',label:'Orange juice',colour:'#e99b39',light:'#ffd27a',stream:'#f4b24c'},
  cola: {name:'Coca-Cola',label:'Coca-Cola',colour:'#492619',light:'#a76f35',stream:'#673b26'},
};

// Each click introduces just one teaching point. Later text is not in the DOM.
export const stages = [
  {title:'Variable',caption:'A container for information.',drink:null,name:false,value:false,next:'Give it a name'},
  {title:'Give it a name.',caption:'Let’s call it My drink.',drink:null,name:true,value:false,next:'Pour in water'},
  {title:'Put something inside.',caption:'Pour water into the cup.',drink:'water',name:true,value:false,next:'What is the value?'},
  {title:'Value',caption:'What the container holds right now.',drink:'water',name:true,value:true,next:'Pour orange juice'},
  {title:'A different value.',caption:'The same cup. Orange juice inside.',drink:'orange',name:true,value:true,next:'Pour Coca-Cola'},
  {title:'Another value.',caption:'Now the cup holds Coca-Cola.',drink:'cola',name:true,value:true,next:'Compare the values'},
  {title:'Same variable. Different values.',caption:'The name stays. The contents can change.',drink:'cola',name:true,value:true,review:true,next:'Connect it to code'},
  {title:'From a cup to code.',caption:'A program stores information about the drink.',drink:'cola',name:true,value:true,bridge:true,next:'Explore two types'},
  {title:'String',caption:'Text stored in a variable.',drink:'cola',types:0,next:'Show an integer'},
  {title:'Integer',caption:'A whole number stored in a variable.',drink:'cola',types:1,next:'Compare the two types'},
  {title:'Two types of value.',caption:'String stores text. Integer stores a whole number.',drink:'cola',types:2,next:'Try a checkout'},
  {title:'Choose your chocolate.',caption:'One chocolate. Two things to remember.',drink:'cola',shop:0,next:'Store the name'},
  {title:'The name is a String.',caption:'productName stores text.',drink:'cola',shop:1,next:'Store the price'},
  {title:'The price is an Integer.',caption:'Our example prices are whole dollars.',drink:'cola',shop:2,next:'See both variables'},
  {title:'Two variables. Two values.',caption:'A name and a price, ready to use.',drink:'cola',shop:3,next:'Print the receipt'},
  {title:'Stored information, put to work.',caption:'The receipt uses the name and price we remembered.',drink:'cola',shop:4,next:'Assign a String'},
  {title:'Assign a String.',caption:'Build a statement for the chocolate’s name.',drink:'cola',assignment:'name',next:'Assign an Integer'},
  {title:'Assign an Integer.',caption:'Build a statement for the chocolate’s price.',drink:'cola',assignment:'price',next:'Variable naming rules'},
  {title:'JavaScript variable names',caption:'Choose a meaningful name. Avoid reserved words.',drink:'cola',keywords:true,next:'Start the exit ticket'},
  {title:'Exit ticket · 1 of 3',caption:'Write your answer before flipping the card.',drink:'cola',quiz:0,next:'Next question'},
  {title:'Exit ticket · 2 of 3',caption:'Write your answer before flipping the card.',drink:'cola',quiz:1,next:'Last question'},
  {title:'Exit ticket · 3 of 3',caption:'Write your answer before flipping the card.',drink:'cola',quiz:2,next:'Finish exit ticket'},
];

export const motionDurations = {drain:1000, pour:1900};

export function transitionPlan(from,to,{replay=false}={}) {
  for (const key of [from,to]) if (key!==null&&!Object.hasOwn(drinks,key)) throw new Error('Unknown drink.');
  if (from===to&&!replay) return [];
  const plan=[];
  if(from!==null) plan.push({kind:'drain',drink:from,duration:motionDurations.drain});
  if(to!==null) plan.push({kind:'pour',drink:to,duration:motionDurations.pour});
  return plan;
}
