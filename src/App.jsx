import { useState } from "react";
import './App.css'
function Squares({value, onClickFunc,id}){
    return(
        <>
            <button onClick={onClickFunc} className="square" id={id}>
                {value}
            </button>
        </>
    )
}


function Board({squares,xIsNext,onPlay}){

    function hundleClick(i){
        if(squares[i] || calculateWinner(squares) ) return;
        const nextSquares = squares.slice();
        nextSquares[i]=(xIsNext? 'X':'O');
		for(let c of nextSquares){
			console.log(c);
		}
        onPlay(nextSquares);        
    }

    
    let status ;
    const winner = calculateWinner(squares);
    if(winner){
        status = ` Winner : ${winner}`;
    }
    else{
        status= `Next Player : ${xIsNext ? 'X':'O' }`    ;
    }
    
    function createRow(start){
        const row = Array();
        for(let i=0 ;i<3;i++){
            row.push(<Squares value={squares[start+i]} onClickFunc={()=>hundleClick(start+i) } id={start+i}/> );
        }
        return(
            <div className="row">
                {row}
            </div>
        );
    }
    function getRows(){
        const rows = Array();
        for(let i=0;i<9;i+=3){
            rows.push(createRow(i));
        }
        return rows;
    }

    return(
        <>
        <h1>{status}</h1>
        {getRows()}    
        </>
    )
}



function Game(){
    const [history , setHistory] = useState([Array(9).fill(null)]);
    const [currentMove , setCurrentMove] = useState(0);

    const currentSquares = history[currentMove];
    const xIsNext = currentMove%2 === 0;
    const [isAscending,setIsAscending] = useState(true);

    function hundlePlay(nextSquares){
        const nextHistory = [...history.slice(0,currentMove+1),nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length-1);
    }
    function jumpTo(index){
        setCurrentMove(index);
    }

    let moves = history.map((element,index)=>{
        let description ;
        if(index==0){
            description = `Go to game start`;
        }
        else{
            description = `Go to move # ${index}`;
        }
        return (
            <li key={index}>
                <button onClick={()=>jumpTo(index)}>
                   {description}
                </button>
            </li>    
        )
        
    })

    if(!isAscending){
        moves = [...moves].reverse();
    }
    for(const a of moves){
        console.log(a);
    }
    let toOrder = ((isAscending)? 'to descending' : 'to Ascending');

    function toogleOrder(){
        setIsAscending(!isAscending);
    }
   

    return(
        <>
        <div className="game">
            <div>
                <Board squares={currentSquares} xIsNext={xIsNext} onPlay={hundlePlay}></Board>
            </div>
            
            <div>
                <button onClick={toogleOrder}>
                    {toOrder}
                </button>
                <ol>
                    {moves}
                </ol>
            </div>

        </div>
        </>
    )
}

function highlightSquares(list){
    for(let a of list){
        //console.log(a);
        const s = document.getElementById(a);
        s.style.backgroundColor='green';
    }
}

function calculateWinner(squares){
    const lines = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]
    for(let i=0;i<lines.length;i++){
        const [a,b,c] = lines[i];
        console.log(a,b,c);
        if(squares[a] && squares[a]==squares[b] && squares[b]==squares[c]){
            highlightSquares([a,b,c]);
            return squares[a];
        }
    }

    for(let i=0;i<9;i++){
        const s = document.getElementById(i);
        if(s) s.style.backgroundColor='whitesmoke';
    }
    return null;
}



export default Game;