import React,{useEffect,useRef,useState} from 'react';
import {exitQuestions,exitQuizDuration,formatQuizTime} from './exit-quiz.mjs';
import './exit-quiz.css';

// The deadline keeps the timer accurate if the browser throttles a background tab.
export function useExitQuizTimer() {
  const [remaining,setRemaining]=useState(exitQuizDuration);
  const [running,setRunning]=useState(false);
  const deadline=useRef(null);

  useEffect(()=>{
    if(!running)return;
    function update(){
      const next=Math.max(0,deadline.current-Date.now());
      setRemaining(next);
      if(next===0)setRunning(false);
    }
    update();
    const interval=setInterval(update,1000);
    return()=>clearInterval(interval);
  },[running]);

  function pause(){
    if(deadline.current!==null)setRemaining(Math.max(0,deadline.current-Date.now()));
    deadline.current=null;
    setRunning(false);
  }
  function toggle(){
    if(running){pause();return}
    if(remaining===0)return;
    deadline.current=Date.now()+remaining;
    setRunning(true);
  }
  function reset(){deadline.current=null;setRunning(false);setRemaining(exitQuizDuration)}
  return {remaining,running,toggle,pause,reset};
}

export default function ExitQuiz({index,revealed,onToggle,timer,finished}) {
  const question=exitQuestions[index];
  const expired=timer.remaining===0;
  const contentId=`exit-question-${index}`;
  return <section className="exit-quiz" aria-label={`Exit ticket question ${index+1} of ${exitQuestions.length}`} data-lesson-interactive>
    <div className="quiz-toolbar">
      <p className="quiz-instructions"><strong>Write independently.</strong><span>1 min per question · 2 min to check</span></p>
      <div className={`quiz-timer ${expired?'time-up':''}`} role="group" aria-label="Shared five-minute activity timer">
        <span className="quiz-time-label">{expired?'Time is up':timer.running?'Time remaining':timer.remaining<exitQuizDuration?'Paused':'5 min total'}</span>
        <span className="quiz-time" role="timer" aria-live="off" aria-label={`${formatQuizTime(timer.remaining)} remaining`}>{formatQuizTime(timer.remaining)}</span>
        <button onClick={timer.toggle} disabled={expired||finished}>{timer.running?'Pause':timer.remaining===exitQuizDuration?'Start 5 min':'Resume'}</button>
        <button className="quiz-timer-reset" onClick={timer.reset} aria-label="Reset the five-minute timer">Reset</button>
      </div>
    </div>

    <div className={`quiz-flashcard ${revealed?'answer-side':'question-side'}`}>
      <div className="quiz-card-meta"><span>Question {index+1} / {exitQuestions.length}</span><span>{question.topic}</span></div>
      <div id={contentId} className="quiz-card-content" aria-live="polite">
        <div className="quiz-card-face" key={`${question.id}-${revealed?'answer':'question'}`}>
          <span className="quiz-side-label">{revealed?'Model answer':'Think first'}</span>
          <h2>{revealed?question.answer:question.question}</h2>
          <pre><code>{revealed?question.answerCode:question.code}</code></pre>
          <p className="quiz-reason">{revealed?question.explanation:`Write your answer to Q${index+1} in your book before turning the card.`}</p>
        </div>
      </div>
      <div className="quiz-card-footer"><span>{revealed?'Compare your answer. Explain any correction.':'Ready? Turn the card to check.'}</span><button className="quiz-flip" onClick={onToggle} aria-expanded={revealed} aria-controls={contentId}>{revealed?'Show question':'Flip to answer'}</button></div>
    </div>

    <div className="quiz-bottom-line">
      <p className="quiz-activity-status" role="status">{finished?'Exit ticket complete. Hand in your answers to Q1–Q3 before you leave.':expired?'Finish your sentence, then check your answers together.':'Keep all three written answers for your exit ticket.'}</p>
      <details className="quiz-teacher-notes" key={question.id}><summary>Teacher notes</summary><p>{question.teacherNote}</p></details>
    </div>
  </section>;
}
