import { useContext } from "react";
import PostContent from "./PostContent";
import { PostList as PostListData } from "../store/post-list-store";
import WelcomeMessage from "./Welcomemessage";

const Postlist =()=>{
 const {postList}= useContext(PostListData);
return(

  <> 
  
  {postList.map((post) => (<PostContent key ={post.id} post={post}/>))}
  

  </>
)

}
export default Postlist ;