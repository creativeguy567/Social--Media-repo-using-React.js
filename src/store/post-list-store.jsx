import { createContext, useReducer } from "react";



export const PostList =createContext({
  postList: [],
  addPost : ()=> {},
  deletePost : ()=> {},

});


const DEFAULT_POST_LIST = [
//   {
//   id : Date.now.toString(),
//    userid,
//   tittle,
//   body ,
//   reaction :reactions,
//   tags,
// },
{
  id : "2",
  title : " Going to Mumbai",
  body : "Hello friends , I am going to Mumbai for my vacation . Hope to enjoy a lot .",
  reaction : 3,
  tags:["vacation" , "Exploring", "Enjoying"]

},
{
  id : "3",
  title : " B.Tech Completed",
  body : "Finally, the struggle of 4 year is completed and we are Graduate now ",
  reaction : 15,
 
  tags:["Enjoying" , "Studying", "College-life"]

},

  {
  id : "4",
  title : " aryan",
  body : "engineering student ",
  reaction : 1,
  userId :"userid",
  tags:["Enjoying" , "Studying", "College-life"]

}

];







const postListReducerFunction=(currPostList , action) =>{
let newPostList=currPostList;

if(action.type==='DELETE_POST'){
  newPostList= currPostList.filter(post => post.id !== action.payload.postid)

}
else if(action.type==='ADD_POST'){
  newPostList =[action.payload , ...currPostList]
}
  return newPostList;
};

const PostListProvider = ({children})=>{
const [postList, dispatchpostList] = useReducer(postListReducerFunction , DEFAULT_POST_LIST);
 
const addPost=(userid, title, PostBody , reactions,tags)=>{
  dispatchpostList({
    type: "ADD_POST",
    payload:{
  id:Date.now().toString(),
  userid,
  title,
  body:PostBody ,
  reaction : reactions,
  tags
    }
  })
}

const deletePost=(postid)=>{
dispatchpostList({
  type : "DELETE_POST",
  payload:{
    postid,
  }
})
}

return <PostList.Provider value = 
{{postList , addPost,deletePost 
}}
>{children}</PostList.Provider>
  
}


  
  
export default PostListProvider;