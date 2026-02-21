
//"EXPORT JavaScript keyword makes this function accessible outside of this file.
//The DEFAULT keyword tells other files using your code that it’s the main function in your file.\
//RETURN JavaScript keyword means whatever comes after is returned as a value to the caller of the function.
//<button> is a JSX element.
//A JSX element is a combination of JavaScript code and HTML tags that describes what you’d like to display.
//className="square" is a button property or prop that tells CSS how to style the button.


//In React, it’s conventional to use onSomething names for props which represent events and handleSomething for the function definitions which handle those events.

//Immutability (does NOT change the original array, returns a new array)
//Immutability makes it very cheap for components to compare whether their data has changed or not.
//Avoiding direct data mutation lets you keep previous versions of the data intact, and reuse them later.


//export default allows a file to export a single primary value that can be imported without curly braces and renamed freely.
import './index.css';
import { useState } from 'react';

function Square({value, onSquareClick}){
// const [value, setValue] = useState(null);

  // function handleClick(){
  //   setValue('X');
  // }
  return(  
<button className="square" onClick={onSquareClick}>
    {value}
    </button>
    )
}

function Board({xIsNext, squares, onPlay}) {

  function handleClick(i){

    //first checking to see if the square already has an X or O value, by returning early. 
    //If the square is already filled, you will return in the handleClick function early—before it tries to update the 

    if(calculateWinner(squares) || squares[i]){
      return;
    }

    const nextSquares = squares.slice();
    if(xIsNext){
      nextSquares[i] = "X"
    }else{
      nextSquares[i] = "O"
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if(winner){
      status = "Winner: " + winner;
  }else{
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
    <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>

      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>

      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

export default function Game(){
  //  const [xIsNext, setXIsNext] = useState(true);
   const [history, setHistory] = useState([Array(9).fill(null)]);
   const [currentMove, setCurrentMove] = useState(0);
   const xIsNext = currentMove % 2 === 0;
   const currentSquares = history[currentMove];

   function handlePlay(nextSquares){
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
     setCurrentMove(nextHistory.length-1);
    //  setXIsNext(!xIsNext);
   }

   function jumpTo(nextMove){
     setCurrentMove(nextMove);
    //  setXIsNext(nextMove % 2 === 0);
   }

   const moves = history.map((squares, move) => {
    let description;
    if(move > 0){
      description = 'Go to move #' + move;
    }else{
      description = 'Go to game start';
    }

    return(
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
   })

  return(
    <div className='game'>
      <div className='game-board'>
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className='game-info'>
       <ol>{moves}</ol>
      </div>
    </div>
  )
}

function calculateWinner(squares){

  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for(let i=0; i<lines.length; i++){
    const [a, b, c] = lines[i];

    if(squares[a] && 
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ){
      return squares[a];
    }
  }
  return null;
}



