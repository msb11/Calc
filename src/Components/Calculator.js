import React, { useState } from "react";



const Calculator = () => {
  const[data,setData] = useState("");
  const getValue = (e) => {
    console.log(e.target.value);
    setData(data.concat(e.target.value))
  }
  const calCulation = () =>{
    setData(eval(data).toString())
  }
  const back =()=>{
    setData(data.slice(0,-1))
  }
  const clear=()=>{
    setData("")
  }

  return (
    <>
      <style>{`
        body{
          background:#f2f2f2;
          font-family:Arial, sans-serif;
        }

        .container{
          width:300px;
          margin:100px auto;
          padding:20px;
          background:#fff;
          border-radius:10px;
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:10px;
          box-shadow:0 5px 15px rgba(0,0,0,0.2);
        }

        .display{
          grid-column:1/-1;
        }

        .display input{
          width:100%;
          height:55px;
          font-size:24px;
          text-align:right;
          padding:0 15px;
          box-sizing:border-box;
          border:2px solid #ccc;
          border-radius:8px;
        }

        button{
          height:50px;
          font-size:18px;
          border:none;
          border-radius:5px;
          cursor:pointer;
          background:#e0e0e0;
        }

        button:hover{
          background:#d4d4d4;
        }

        .operator{
          background:#ff9500;
          color:white;
        }

        .operator:hover{
          background:#e08900;
        }
      `}</style>

      <div className="container">
        <div className="display">
          <input placeholder="0" value={data} />
        </div>

        <button onClick={getValue} value="(">(</button>
        <button onClick={getValue} value=")">)</button>
        <button onClick={getValue} value="%">%</button>
        <button className="operator" onClick={clear} >AC</button>

        <button onClick={getValue} value="7">7</button>
        <button onClick={getValue} value="8">8</button>
        <button onClick={getValue} value="9">9</button>
        <button className="operator" onClick={getValue} value="*">*</button>

        <button onClick={getValue} value="4">4</button>
        <button onClick={getValue} value="5">5</button>
        <button onClick={getValue} value="6">6</button>
        <button className="operator" onClick={getValue} value="+">+</button>

        <button onClick={getValue} value="1">1</button>
        <button onClick={getValue} value="2">2</button>
        <button onClick={getValue} value="3">3</button>
        <button className="operator" onClick={getValue} value="-">-</button>

        <button onClick={getValue} value="0">0</button>
        <button onClick={back} >Back</button>
        <button className="operator" onClick={getValue} value="/">/</button>
        <button className="operator" onClick={calCulation} >=</button>
      </div>
    </>
  );
};

export default Calculator;
