import { useContext, useRef } from "react";
import {PostList }from "../store/post-list-store";

const CreatePost =() => {
  const {addPost}= useContext(PostList);


const useridElement=useRef();
const tittleElement=useRef();
const PostBodyElement=useRef();
const reactionsElement=useRef();
const tagsElement=useRef();


const handleSubmit =(event) =>{
  event.preventDefault();
  const userid=useridElement.current.value;
  const tittle=tittleElement.current.value;
  const PostBody =PostBodyElement.current.value;
  const reactions = reactionsElement.current.value;
  const tags = tagsElement.current.value.split(/\s+/).filter(Boolean);

useridElement.current.value=" ";
tittleElement.current.value=" ";
PostBodyElement.current.value=" ";
reactionsElement.current.value= " ";
 tagsElement.current.value=" ";





  addPost(userid, tittle, PostBody , reactions,tags );
};





  return(
    <>
    <form className="createPostItems" onSubmit={handleSubmit}>

 <div className="mb-3">
    <label htmlFor="useridElement" className="form-label"> Enter your User Id here </label>
    <input
    ref={useridElement}
     type="text" className="form-control "
    placeholder="Please enter a valid user Id  "
     id="useridElement" />
  </div>
 


  <div className="mb-3">
    <label htmlFor="tittleElement" className="form-label"> Post Tittle</label>
    <input
    ref={tittleElement}
    type="text" className="form-control "
    placeholder="Tell us about your experience. How you are feeling today . . . . "
     id="tittleElement" />
  </div>
  <div className="mb-3">
    <label htmlFor="PostBodyElement" className="form-label">
      Post Description
      </label>
   
    <textarea 
    ref={PostBodyElement}
    type="text" 
    rows="5"
    placeholder="Give a short description about your post . . . . ." className="form-control" id="PostBodyElement">
      </textarea> 
  </div>
  

  <div className="mb-3">
    <label htmlFor="reactionsElement" className="form-label"> Number of people reacted on this post </label>
    <input
    ref={reactionsElement}
    type="text" className="form-control "
    placeholder="Number of people reacted  "
     id="reactionsElement" />
  </div>


  <div className="mb-3">
    <label htmlFor="tagsElement" className="form-label">Enter your tags here  </label>
    <input 
    ref={tagsElement}
    type="text" className="form-control "
    placeholder="Please mention your Hastags  "
     id="tagsElement" />
  </div>

  
  <button type="submit" className="btn btn-primary">Post</button>
</form>
    </>
  )

}
export default CreatePost ;