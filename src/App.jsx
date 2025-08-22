import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setNum(Number(value))
  };


  const add = () => {
    if (num !== '') {
      setCount(count + num);
    }
    else {
      alert("number is empty")
    }
  };

  const minus = () => {
    if (num !== '') {
      setCount(count - num);
    }
    else {
      alert("number is empty")
    }
  };

  const reset = () => {
    setCount(0);
  };

  
  const color =  {
    backgroundColor : count < 0 ? 'red':'green'
    
  };

  return (
    <>
      <div className="container">
        <div className="input">
          <input
            value={num}
            onChange={handleChange}
            type="number"
            placeholder="Enter your number"
          />
        </div>

        <h2>count is {count}</h2>
        <div className="btns">
          <button style={color} onClick={add}>+</button>
          <button style={color}  onClick={minus}>-</button>
          <button style={color}  onClick={reset}>reset</button>
        </div>
      </div>
    </>
  );
}

export default App;
