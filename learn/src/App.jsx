import { useEffect, useRef, useState } from "react";
import Card from "./Components/Card";
import NewCard from "./Components/Newcard";
import NewCard1 from "./Components/Newcard1";

  
// }

// export function Thenga(){
//   return <div>thenga</div>
// }

// export function Manga(){
//   return <div>manga</div>
// }
// export default function App(){
//   return <div> <Card title="title1" content="content1"/>
//   <Card title="title2" content="content2"/>
//   <NewCard title="new card1" content="hiiiii"/>
//   <NewCard1 title="newcard2" content="welcome"/></div>
// }

// export default function App() {
//  return <div><NewCard /> </div>
// }

// usestate 
// function increment(){
//   console.log('increment called')
// }
// export default function App(){
//   return <div><h1>count=0</h1>
//   <button onClick={increment}>+</button></div>
// }


// we can write this in another way using arrow function
// export default function App(){
//   const increment=()=>{
//     console.log("increment called using arrow function");
//   };
//   return <div><h1>count=0</h1>
//   <button onClick={increment}>+</button></div>
// }


//now i want the count to change in webpage during each click so we use usestate:its ahook
// export default function App(){
//   const increment=()=>{
//     count++;
//     console.log("the count is",count);
//   };
//   let count=0;
//   return <div><h1>{count}</h1>
//   <button onClick={increment}>+</button></div>
// }

// //A state variable is a variable that stores data that can change over time and affects how something behaves or looks.
// export default function App(){
//   const increment=()=>{
//     setcount(count+1);
//     console.log("the count is",count);
//   };
//   const [count,setcount] =useState(0);
//   return <div><h1>{count}</h1>
//   <button onClick={increment}>+</button></div>
// }


//lets do map
// function BLOG({title,content}){
//   return <div>
//     <h1>{title}</h1>
//     <p>{content}</p>
//   </div>
// }
// export default function App(){
//   const blogs=[
//     {title:"my blog1",content:"my blog1 content"},
//     {title:"my blog2",content:"my blog2 content"},
//     {title:"my blog3",content:"my blog3 content"},
//     {title:"my blog4",content:"my blog4 content"},
//     {title:"my blog5",content:"my blog5 content"},
//   ]

//   return <div><h1>BLOG</h1><hr/>
//   {blogs.map(blog=><BLOG title={blog.title} content={blog.content}/>)}</div>
// }


//effects
// export default function App(){
//   const data={
//     kerala:'tvm',karnataka:'bengalore',tamilnadu:'chennai',
//   };
//   const [selectedstate,setselectedstate]= useState("karnataka");
//   const [capital,setcapital]= useState("tvm");
//   const changestate=(e)=>{
//     setselectedstate(e.target.value)
//     setcapital(data[e.target.value])
//     console.log(e.target.value)
//   }
  
//   return (
//   <div>
//     <select onChange={changestate}>
//       <option value="kerala">kerala</option>
//       <option value="karnataka">karnataka</option>
//       <option value="tamilnadu">tamilnadu</option>
//     </select>
//     <p>selected state is:{selectedstate}</p>
//     <p>capital of the state is:{capital}</p>
//   </div>
//   );
// }

//using useeffect
// export default function App(){
//   const data={
//     kerala:'tvm',karnataka:'bengalore',tamilnadu:'chennai',
//   };
//   const [selectedstate,setselectedstate]= useState("karnataka");
//   const [capital,setcapital]= useState("tvm");
//   const changestate=(e)=>{
//     setselectedstate(e.target.value)
    
//     console.log(e.target.value)
//   }
//   const changecapital=()=>{
//     setcapital(data[selectedstate])
//     console.log("changecapital called");
//   };
//   useEffect(changecapital,[selectedstate]);
  
//   return (
//   <div>
//     <select onChange={changestate}>
//       <option value="kerala">kerala</option>
//       <option value="karnataka">karnataka</option>
//       <option value="tamilnadu">tamilnadu</option>
//     </select>
//     <p>selected state is:{selectedstate}</p>
//     <p>capital of the state is:{capital}</p>
//   </div>
//   );
// }

//useRef

// export default function App(){
//   const facts={
//     0:"first digit",
//     1:"comes next to 0",
//   };
//   const [fact,setfact]= useState();
//   const numberRef=useRef();
//   const getFact=()=>{
//     setfact(facts[numberRef.current.value])
//   };
//   return <div>
//     <input ref={numberRef} type='number' placeholder="enter a number"/>
//     <button onClick={getFact}>get fact</button>
//     <p>the fact is:{fact}</p>
//   </div>
// }


export default function App(){
  const facts={
    0:"first digit",
    1:"comes next to 0",
  };
  const [fact,setfact]= useState();
  const numberRef=useRef();
  const getFact= async()=>{
    const number=numberRef.current.value;
    const response= await fetch(`https://api.allorigins.win/get?url=http://numbersapi.com/${number}`);
    const text= await response.text();
    console.log(text);
    // setfact(facts[numberRef.current.value])
  };
  return <div>
    <input ref={numberRef} type='number' placeholder="enter a number"/>
    <button onClick={getFact}>get fact</button>
    <p>the fact is:{fact}</p>
  </div>
}