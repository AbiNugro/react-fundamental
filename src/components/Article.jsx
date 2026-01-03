import { useContext } from "react"
import { GlobalContext } from "../context"

const ArticleStatus = ({ isNew }) => {
  return isNew && <span>BAR</span>
}

const NewArticle = () => {
  return <span>BARU</span>
}

function Article(props) {
  const user = useContext(GlobalContext);

  return (
    <>
      <h3>{props.title}</h3>
      <small>
        Date : {props.date}, 
        tags: {props.tags.join(", ")} {""}
        
        {/* {""} = sama seperti spasi */}
        {/* conditional rendering menggunakan ternary  */} 
        {props.isNew ? "B" : "L"} {""}
        {/* ternary lebih singkat gaada falsenya */} 
        {props.isNew && "BA"} {""}
         {/* pengecekan diluar */}
        <ArticleStatus isNew={props.isNew}/> {""}
        {/* pengecekan didalam */}
        {props.isNew && <NewArticle />}
      </small>
      <div>
        <small>Ditulis oleh {user.username}</small>
      </div>
    </>
  );
}

export default Article;
