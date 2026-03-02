import './Newcard.css'

export default function NewCard(props){
    const {title, content}= props;
    return(
        <div className='Newcard'><h1>{title}</h1>
        <p>{content}</p></div>
    );
}