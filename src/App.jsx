import { useState } from "react";
import "./App.css"
function App() {

  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);

  const date = new Date();
  date.setDate(date.getDate() + count); // add 5 days
  console.log(date);


  function handleStep(event) {
    // if(step>0) setStep((step) => step - 1);
    setStep(Number(event.target.value));
  }
  function handleStepPlus() {
    setStep((step) => step + 1);
  }

  function handleCount(event){
     setCount(Number(event.target.value));
  }

  function handleCountPlus() {
    setCount((count) => count + step);
  }
  function handleCountMinus() {
    setCount((count) => count - step);

  }
  return (
    <>

      <div className="container">

        <section className="step">
          <input type="range" min="0" max="10" value={step} onChange={handleStep} /><span>{step}</span>
        </section>

        <section className="count">
          <button onClick={handleCountMinus}>-</button>
          <input type="number" value={count} onChange={handleCount} />
          
          <button onClick={handleCountPlus}>+</button>
        </section>
        <section className="date">
          <p>{count < 0 ? count + (count * -2) : count} days {count >= 0 ? `from today is ${date} ` : ` ago from today was ${date}`}</p>
        </section>

      </div>
    </>
  )
}

export default App;