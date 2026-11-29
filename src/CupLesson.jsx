import React,{useEffect,useId,useRef,useState} from 'react';
import {drinks,stages,transitionPlan,motionDurations} from './cup-sequence.mjs';
import './cup-lesson.css';
import NamingReference from './NamingReference.jsx';
import AssignmentLesson from './AssignmentLesson.jsx';
import {lastReveal,revealActions} from './assignment.mjs';
import ChocolateLesson,{CodeBridge,TypeLesson} from './ChocolateLesson.jsx';
import useMotionPreference from './useMotionPreference.jsx';
import ExitQuiz,{useExitQuizTimer} from './ExitQuiz.jsx';
import {exitQuestions} from './exit-quiz.mjs';
import './motion.css';

function SmallIcon({name}){
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={name==='reset'?'M4 8a8 8 0 1 1-1 8 M4 3v6h6':name==='fullscreen'?'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6':'M15 5l-7 7 7 7'}/></svg>
}

function DrinkSource({kind}){
  if(kind==='cola')return <g className="drink-source cola-source"><ellipse cx="0" cy="165" rx="40" ry="10" fill="#822b25"/><path d="M-40 9Q-44 80-40 165Q0 179 40 165V9Z" fill="url(#can-red)" stroke="#ae322b" strokeWidth="2"/><ellipse cx="0" cy="9" rx="40" ry="10" fill="#d6dad5" stroke="#738078" strokeWidth="2"/><ellipse cx="0" cy="8" rx="32" ry="6" fill="#f3f3e9"/><ellipse cx="0" cy="5" rx="12" ry="4" fill="#424a42"/><path d="M-8 6l10-5 10 4-10 6z" fill="#aab3a8" stroke="#647166"/><path d="M-37 117Q-8 88 38 118" fill="none" stroke="#fff9" strokeWidth="4"/><text x="0" y="69" textAnchor="middle" className="cola-word" fill="white" textLength="70" lengthAdjust="spacingAndGlyphs">Coca-Cola</text><text x="0" y="88" textAnchor="middle" fontFamily="sans-serif" fontSize="8" letterSpacing="1.7" fill="#fff9">ORIGINAL</text><path d="M-29 24v119" stroke="white" opacity=".16" strokeWidth="5"/><path d="M28 25v125" stroke="#7c211d" opacity=".3" strokeWidth="8"/></g>;
  const orange=kind==='orange';
  return <g className={`drink-source ${orange?'juice-source':'water-source'}`}><path d="M-13-3v30q-25 15-28 39v111q41 21 82 0V66q-3-25-28-39V-3z" fill={orange?'#f5b34f':'#dcedef'} stroke="#68867f" strokeWidth="2.5"/><path d="M-36 75v96q36 17 72 0V75z" fill={orange?'#eba03b':'#8cc5dd'} opacity=".9"/><path d="M-13 9h26 M-12 17h24" stroke="#6d8f88" strokeWidth="2"/><rect x="-38" y="87" width="76" height="57" rx="3" fill={orange?'#fff2ce':'#f2faf8'} stroke={orange?'#cda561':'#b8d1cf'}/><text x="0" y="113" textAnchor="middle" fontFamily="'Patrick Hand', cursive" fontSize="21" fill={orange?'#8e5c22':'#4a7182'}>{orange?'Orange':'Water'}</text>{orange&&<><text x="0" y="130" textAnchor="middle" fontFamily="sans-serif" fontSize="9" letterSpacing="1" fill="#987644">JUICE</text><circle cx="0" cy="156" r="10" fill="#ffe3a0" stroke="#bd8138"/></>}<path d="M-28 56v23 M-30 154v13" stroke="white" opacity=".7" strokeWidth="5" strokeLinecap="round"/><ellipse cx="0" cy="-3" rx="14" ry="4.5" fill={orange?'#ffe6a8':'#dcefed'} stroke="#607b75" strokeWidth="2"/></g>;
}

function CupPicture({stage,liquid,phase,motionKey,valueVisible}){
  const clipId=useId().replace(/:/g,'');const drink=liquid?drinks[liquid]:null;
  return <div className={`cup-picture ${phase} ${liquid||'empty'}`}>
    <svg className="cup-scene" viewBox="0 0 900 700" role="img" aria-label={liquid?`The same cup ${phase==='pouring'?'being filled with':phase==='draining'?'being emptied of':'holding'} ${drinks[liquid].name}`:'An empty glass cup'}>
      <defs>
        <clipPath id={clipId}><path d="M291 183Q440 198 589 183L544 589Q440 611 336 589Z"/></clipPath>
        <linearGradient id="glass-shine" x1="0" x2="1"><stop stopColor="#c9dfd5" stopOpacity=".26"/><stop offset=".27" stopColor="#fff" stopOpacity=".03"/><stop offset=".8" stopColor="#e9f5f0" stopOpacity=".05"/><stop offset="1" stopColor="#8cafa4" stopOpacity=".23"/></linearGradient>
        <linearGradient id="water-fill" x1="0" y1="0" x2="1" y2=".6"><stop stopColor="#b2dbe8"/><stop offset=".42" stopColor="#83bbd3"/><stop offset="1" stopColor="#6caac7"/></linearGradient>
        <linearGradient id="orange-fill" x1="0" x2="1"><stop stopColor="#ffc66a"/><stop offset=".45" stopColor="#efa237"/><stop offset="1" stopColor="#dd8c27"/></linearGradient>
        <linearGradient id="cola-fill" x1="0" x2="1"><stop stopColor="#81522b"/><stop offset=".35" stopColor="#55301c"/><stop offset="1" stopColor="#351f18"/></linearGradient>
        <linearGradient id="can-red" x1="0" x2="1"><stop stopColor="#b7352c"/><stop offset=".36" stopColor="#e44b3c"/><stop offset=".72" stopColor="#cc372b"/><stop offset="1" stopColor="#a92522"/></linearGradient>
        <radialGradient id="floor-shadow"><stop stopColor="#496c59" stopOpacity=".18"/><stop offset="1" stopColor="#496c59" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="441" cy="627" rx="202" ry="25" fill="url(#floor-shadow)"/>
      {phase==='pouring'&&<g key={`source-${motionKey}`} className="source-flight"><DrinkSource kind={liquid}/></g>}
      {phase==='draining'&&<path key={`out-${motionKey}`} className="out-stream" d="M106 347Q45 366 35 426T10 550" fill="none" stroke={drink?.stream} strokeWidth="13" strokeLinecap="round"/>}
      <g className="glass-group" key={phase==='draining'?`drain-${motionKey}`:'glass'}>
        <path d="M280 180Q440 165 600 180L553 598Q441 624 327 598Z" fill="#fbfffc" fillOpacity=".45"/>
        <g clipPath={`url(#${clipId})`}>
          {drink&&<g key={`fill-${motionKey}`} className="liquid-body"><path d="M270 374Q314 359 357 372T445 372T533 372T621 372V640H270Z" fill={`url(#${liquid}-fill)`}/><path className="surface-ripple" d="M270 373Q314 358 357 372T445 372T533 372T621 372" fill="none" stroke={liquid==='cola'?'#ba925b':'#fff'} strokeOpacity={liquid==='cola'?'.8':'.55'} strokeWidth={liquid==='cola'?'9':'5'}/>{liquid==='cola'&&<g className="cola-bubbles">{[0,1,2,3,4,5,6,7].map((n)=><circle key={n} cx={350+n*24} cy={510-(n%3)*31} r={2+(n%3)} fill="#e4b56b" opacity=".5" style={{animationDelay:`${n*.23}s`}}/>)}</g>}</g>}
          {phase==='pouring'&&<path key={`stream-${motionKey}`} className="inner-stream" d="M440 170Q436 315 443 504" stroke={drink?.stream} strokeWidth="14" fill="none" strokeLinecap="round"/>}
        </g>
        <path d="M280 180L327 598Q441 624 553 598L600 180" fill="url(#glass-shine)" stroke="#47655b" strokeWidth="6" strokeLinejoin="round"/>
        <ellipse cx="440" cy="180" rx="160" ry="16" fill="none" stroke="#48675e" strokeWidth="6"/>
        <path d="M285 182Q440 208 595 182" fill="none" stroke="#d9ebe0" strokeWidth="3"/>
        <path d="M306 209L346 575" fill="none" stroke="white" strokeOpacity=".7" strokeWidth="11" strokeLinecap="round"/>
        <path d="M574 218L536 565" fill="none" stroke="#dceee4" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round"/>
        <path d="M343 592Q441 612 540 592" fill="none" stroke="#edf6ed" strokeWidth="5" strokeLinecap="round"/>
      </g>
      {phase==='pouring'&&<path key={`top-stream-${motionKey}`} className="top-stream" d="M440 97Q432 129 440 180" fill="none" stroke={drink?.stream} strokeWidth="14" strokeLinecap="round"/>}
      {stage.name&&<g className="cup-name-tag"><path d="M336 99L545 95L549 151L338 155Z" fill="#f3dda2" stroke="#c8b57e" strokeWidth="1.5"/><path d="M354 98L373 98" stroke="#e6ca82" strokeWidth="11" opacity=".6"/><text x="442" y="135" textAnchor="middle" fontFamily="'IBM Plex Mono',monospace" fontSize="31" fill="#315e84">My drink</text></g>}
      {valueVisible&&<g className="value-annotation" key={liquid}><path className="value-pointer" d="M533 422Q642 469 687 422" fill="none" stroke="#6c8771" strokeWidth="2.7" strokeLinecap="round"/><path d="M539 420l-11-2 4 11" fill="none" stroke="#6c8771" strokeWidth="2.7" strokeLinecap="round"/><text x="704" y="406" fontFamily="'Patrick Hand',cursive" fontSize="36" fill="#586e56">value</text><text x="704" y="449" fontFamily="'DM Sans',sans-serif" fontSize={liquid==='orange'?27:31} fontWeight="600" fill={liquid==='water'?'#356c8b':liquid==='orange'?'#a35f16':'#643a2a'}>{drink?.name}</text></g>}
    </svg>
    {valueVisible&&<div className="mobile-value"><span>value</span><strong>{drink?.name}</strong></div>}
  </div>;
}

export default function CupLesson(){
  const {preference,reduced,changePreference}=useMotionPreference();
  const [sceneReplay,setSceneReplay]=useState(0);
  const [quizAnswers,setQuizAnswers]=useState(()=>exitQuestions.map(()=>false));
  const [quizFinished,setQuizFinished]=useState(false);
  const quizTimer=useExitQuizTimer();
  const [step,setStep]=useState(0),[choice,setChoice]=useState('cola'),[cycle,setCycle]=useState(0),[phase,setPhase]=useState('idle'),[liquid,setLiquid]=useState(null),[motionKey,setMotionKey]=useState(0),[full,setFull]=useState(false),[selected,setSelected]=useState(null),[reveal,setReveal]=useState(0);
  const current=useRef(null),busy=useRef(false),stepRef=useRef(0),root=useRef(null),replay=useRef(false);
  const stage=stages[step],isQuiz=stage.quiz!==undefined,target=(stage.review||stage.bridge||stage.shop!==undefined||stage.types!==undefined||stage.assignment||stage.keywords||isQuiz)?choice:stage.drink,animating=phase!=='idle',valueVisible=stage.value&&liquid!==null&&!animating;
  const cupStage=!stage.bridge&&stage.shop===undefined&&stage.types===undefined&&!stage.assignment&&!stage.keywords&&!isQuiz;
  const canReplay=(cupStage&&Boolean(target))||stage.shop===4||(stage.assignment&&(reveal===6||reveal===9));
  useEffect(()=>{
    let cancelled=false;const timers=[];
    function later(fn,ms){const timer=setTimeout(()=>{if(!cancelled)fn()},ms);timers.push(timer)}
    function finish(value){current.current=value;setLiquid(value);setPhase('idle');busy.current=false}
    if(stepRef.current===0){finish(null);return()=>{cancelled=true}}
    if(reduced){replay.current=false;finish(target);return()=>{cancelled=true}}
    const plan=transitionPlan(current.current,target,{replay:replay.current});replay.current=false;
    if(!plan.length){finish(target);return()=>{cancelled=true}}
    busy.current=true;
    function run(i){if(i===plan.length){finish(target);return}const action=plan[i];setLiquid(action.drink);setPhase(action.kind==='drain'?'draining':'pouring');setMotionKey(k=>k+1);later(()=>{if(action.kind==='drain'){current.current=null;setLiquid(null)}else current.current=action.drink;run(i+1)},action.duration)}
    run(0);return()=>{cancelled=true;timers.forEach(clearTimeout)};
  },[target,cycle,reduced]);
  function replayAnimation(){if(busy.current||reduced||!canReplay)return;if(cupStage){replay.current=true;busy.current=true;setCycle(k=>k+1)}else setSceneReplay(k=>k+1)}
  function go(index){if(busy.current)return;const next=Math.max(0,Math.min(stages.length-1,index));if(next===stepRef.current)return;const nextStage=stages[next];const nextTarget=(nextStage.review||nextStage.bridge||nextStage.shop!==undefined||nextStage.types!==undefined||nextStage.assignment||nextStage.keywords||nextStage.quiz!==undefined)?choice:nextStage.drink;if(nextTarget!==current.current)busy.current=true;if(nextStage.quiz===undefined)quizTimer.pause();stepRef.current=next;setReveal(0);setStep(next)}
  function resetExitTicket(){setQuizAnswers(exitQuestions.map(()=>false));setQuizFinished(false);quizTimer.reset()}
  function restart(){busy.current=false;replay.current=false;stepRef.current=0;setStep(0);setChoice('cola');setSelected(null);setReveal(0);setCycle(k=>k+1);resetExitTicket()}
  const needsResponse=stage.shop===0&&!selected;
  const atEnd=step===stages.length-1&&(!stage.assignment||reveal===lastReveal);
  function setQuizAnswer(value){setQuizAnswers(answers=>answers.map((shown,i)=>i===stage.quiz?value:shown));if(!value)setQuizFinished(false)}
  function advance(){if(busy.current||needsResponse)return;if(stage.assignment&&reveal<lastReveal){setReveal(r=>Math.min(lastReveal,r+1));return}if(isQuiz&&!quizAnswers[stage.quiz]){setQuizAnswer(true);return}if(stepRef.current===stages.length-1){if(isQuiz){setQuizFinished(true);quizTimer.pause()}return}go(stepRef.current+1)}
  function back(){if(busy.current)return;if(stage.assignment&&reveal>0)setReveal(r=>r-1);else go(stepRef.current-1)}
  function retryCheckout(){if(busy.current)return;setSelected(null);resetExitTicket();go(stages.findIndex(s=>s.shop===0))}
  function choose(key){if(busy.current)return;replay.current=key===choice;busy.current=true;setChoice(key);setCycle(k=>k+1)}
  useEffect(()=>{function key(e){if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.closest('button,a,input,select,textarea,summary,[contenteditable="true"]'))return;if(e.key==='ArrowRight'){e.preventDefault();advance()}else if(e.key==='ArrowLeft'){e.preventDefault();back()}else if(e.code==='Space'||e.key===' '){e.preventDefault();advance()}else if(e.key==='Home'){e.preventDefault();restart()}}document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key)},[step,choice,selected,reveal,quizAnswers,quizFinished]);
  useEffect(()=>{function change(){setFull(Boolean(document.fullscreenElement))}document.addEventListener('fullscreenchange',change);return()=>document.removeEventListener('fullscreenchange',change)},[]);
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await root.current.requestFullscreen()}catch{}}
  return <div className="cup-lesson" ref={root} data-motion={reduced?'reduced':'full'} style={{'--pour-duration':`${motionDurations.pour}ms`,'--drain-duration':`${motionDurations.drain}ms`}}>
    <main className={`lesson-stage step-${step} ${stage.review?'review-stage':''} ${stage.shop!==undefined||stage.types!==undefined?'shop-stage':''} ${stage.bridge?'bridge-stage':''} ${stage.assignment?'assignment-stage':''} ${stage.keywords?'naming-stage':''} ${isQuiz?'quiz-stage':''}`} onClick={e=>{if(!e.target.closest('button,a,input,select,label,textarea,[data-lesson-interactive]'))advance()}} aria-busy={animating}>
      <header className="lesson-top"><span>CT 14.2</span><div className="lesson-tools"><label className="motion-control">Animations<select aria-label="Animation setting" value={preference} onChange={e=>changePreference(e.target.value)}><option value="full">On</option><option value="reduced">Off</option></select></label>{canReplay&&<button className="replay-button" onClick={replayAnimation} disabled={animating||reduced}>Replay animation</button>}</div><span className="step-indicator" aria-label={`Step ${step+1} of ${stages.length}`}>{step+1} <span>/ {stages.length}</span></span></header>
      <div className="lesson-heading" key={step}><h1>{stage.title}</h1><p>{stage.caption}</p></div>
      <div className="scene-area" key={`scene-${sceneReplay}`}>{isQuiz?<ExitQuiz index={stage.quiz} revealed={quizAnswers[stage.quiz]} onToggle={()=>setQuizAnswer(!quizAnswers[stage.quiz])} timer={quizTimer} finished={quizFinished}/>:stage.keywords?<NamingReference/>:stage.assignment?<AssignmentLesson kind={stage.assignment} selected={selected} reveal={reveal}/>:stage.types!==undefined?<TypeLesson step={stage.types}/>:stage.shop!==undefined?<ChocolateLesson step={stage.shop} selected={selected} onSelect={setSelected} onRetry={retryCheckout}/>:stage.bridge?<CodeBridge drink={drinks[choice].name}/>:<CupPicture stage={stage} liquid={liquid} phase={phase} motionKey={motionKey} valueVisible={valueVisible}/>}
        {stage.review&&!animating&&<div className="drink-picker" role="group" aria-label="Try a different value">{Object.entries(drinks).map(([key,d])=><button key={key} className={choice===key?'selected':''} aria-pressed={choice===key} onClick={()=>choose(key)}><span className={`drink-swatch ${key}`} aria-hidden="true"/>{d.label}</button>)}</div>}
      </div>
      <div className="stage-live" role="status" aria-live="polite">{animating?phase==='pouring'?`Pouring ${drinks[liquid]?.name}.`:'Emptying the cup.':stage.review?`The variable myDrink currently holds ${drinks[liquid]?.name}.`:step===3?'The contents are the value: water.':''}</div>
    </main>
    <footer className="lesson-controls"><div className="secondary-controls"><button className="back-button" onClick={back} disabled={step===0||animating}><SmallIcon name="back"/><span>Back</span></button><button className="icon-button" aria-label="Restart from the empty cup" title="Restart" onClick={restart}><SmallIcon name="reset"/></button></div><span className="pace-hint">{needsResponse?'Choose a chocolate to continue.':isQuiz?quizFinished?'Hand in your three answers.':'Write first. Flip to check.':atEnd?'Choose another chocolate, or use Back.':'Click the page or press Space.'}</span><div className="forward-controls"><button className="icon-button fullscreen-button" aria-label={full?'Exit full screen':'Enter full screen'} title="Full screen" onClick={fullscreen}><SmallIcon name="fullscreen"/></button><button className="advance-button" onClick={atEnd&&(!isQuiz||quizFinished)?retryCheckout:advance} disabled={animating||needsResponse}>{animating?(phase==='pouring'?'Pouring…':'Emptying…'):isQuiz&&!quizAnswers[stage.quiz]?'Reveal answer':atEnd&&(!isQuiz||quizFinished)?'Choose another chocolate':stage.assignment&&reveal<lastReveal?revealActions[reveal]:stage.next}</button></div></footer>
  </div>;
}
