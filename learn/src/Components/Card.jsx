import './card.css'
export default function Card(props){
    console.log(props);
  return (
    <div className='card'><h1>{props.title}</h1>
    <p>{props.content}</p></div>
  );
}



