import "bootstrap/dist/css/bootstrap.min.css"
import './App.css'
import Header from "./components/header"
import Footer from "./components/Footer"
import Sidebar from "./components/Sidebar"
import CreatePost from "./components/CreatePost"
import Postlist from "./components/Postlist"
import { useState } from "react"
import PostListProvider from "./store/post-list-store"

function App() {

  const [SelectTab , setSelectTab]=useState("Home");

  return (
   
    <>
    <PostListProvider>
    <div className="content-items">
    <Sidebar SelectTab={SelectTab} setSelectTab={setSelectTab}></Sidebar>
    <div className="app-content">
    <Header></Header>

    {SelectTab==="Home" ? ( <Postlist></Postlist>):(<CreatePost></CreatePost>) }
   
   
    <Footer></Footer>
    </div>
    </div>
    </PostListProvider>
    </>

  )
}

export default App
