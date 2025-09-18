
import './App.css'
import Counter from './Counter';

function App() {
  function handleClick(){
    alert('i am clicked');
  }

  const handleClick3 = ()=>{
alert('clicked 3')
  }

  const handleAdd5 =(num)=>{
    const added = num+5;
    alert(added)
  }

  return (

    <>
     
      <h1>Vite + React</h1>
      <Counter></Counter>


      {/* <button onClick="handleClick()">click me</button> */}
      <button onClick={handleClick}>click me</button>
      <button onClick={function handleClick(){
    alert('i am clicked 2');
  }}>click me 2</button>
  <button onClick={handleClick3}>click me3</button>
  <button onClick={()=>alert('clicked4')}>click me4</button>
  {/* <button onClick={handleAdd5(5)}>click me 5</button> */}
  {/* jokhon  parameter  thakbe  tokhon  to  parameter  deyar 
   jonno  bondhoni  ditei  hobe ,  kintu  button  click  porjonto  
   wait  korbe na  ,  ei  somossa  erate  ebar  wraping  system  
   korte  hoy  , solution holo  ekta  normal  arrow  function 
    diye  wrap  korte  hobe  */}
  <button onClick={()=>handleAdd5(7)}>click me 5</button>





      
    </>
  )
}

export default App
