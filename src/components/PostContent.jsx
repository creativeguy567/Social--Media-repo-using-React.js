import { RiDeleteBin3Fill } from "react-icons/ri";
import { MdAddReaction } from "react-icons/md";
import { useContext } from "react";
import { PostList } from "../store/post-list-store";
const PostContent = ({post}) => {

const {deletePost} =useContext(PostList);

  return(
    <>
    <div className="card post-card" style={{width: "18rem"}}>

  {/* <img src="..." className="card-img-top" alt="..."/> */}
  <div className="card-body">
    {post.tags.map((tag , index)=> (<span key ={index}className="badge text-bg-info hashtag">{tag}</span>) )}
    
    <h5 className="card-title">{post.title}
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
      style={{cursor : "pointer"}}
      onClick={()=>deletePost(post.id)}
      >
    <RiDeleteBin3Fill />
    
  </span>
    </h5>
    <p className="card-text">{post.body}</p>
 <div className="alert alert-success reaction-count" role="alert">
  Share your opinion with us :- <br></br>
   {post.reaction} people reacted on this post       <MdAddReaction />
</div>

    <a href="#" className="btn btn-primary">See More</a>
   
   
  </div>
</div>
    </>
  )

}
export default PostContent;