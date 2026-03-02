import './Newcard1.css'

export default function NewCard1({title,content}){
    return(
        <div className='Newcard1'><h1>{title}</h1>
        <p>{content}</p></div>
    );
}