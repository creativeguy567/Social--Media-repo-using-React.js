const Sidebar =( {SelectTab , setSelectTab}) =>{


const handleOnclick=(tabName)=>{
  setSelectTab(tabName)
}


   
  return (
    <>
    <div className="d-flex flex-column flex-shrink-0 p-3 bg-body-tertiary sidebar" style={{ width: "200px" }}>
      <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none">
        <svg className="bi pe-none me-2" width="40" height="32" aria-hidden="true">
          <use xlinkHref="#bootstrap"></use>
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chat-heart me-2" viewBox="0 0 16 16">
  <path fillRule="evenodd" d="M2.965 12.695a1 1 0 0 0-.287-.801C1.618 10.83 1 9.468 1 8c0-3.192 3.004-6 7-6s7 2.808 7 6-3.004 6-7 6a8 8 0 0 1-2.088-.272 1 1 0 0 0-.711.074c-.387.196-1.24.57-2.634.893a11 11 0 0 0 .398-2m-.8 3.108.02-.004c1.83-.363 2.948-.842 3.468-1.105A9 9 0 0 0 8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6a10.4 10.4 0 0 1-.524 2.318l-.003.011a11 11 0 0 1-.244.637c-.079.186.074.394.273.362a22 22 0 0 0 .693-.125M8 5.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"/>
</svg> 

        <span className="fs-4">GOSSIPgram</span>
      </a>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        <li onClick={()=>{handleOnclick("Home")}}
        className="nav-item">
          <a href="#" className={`nav-link link-body-emphasis ${SelectTab==="Home" && "active" }`} aria-current="page">
            <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
              <use xlinkHref="#home"></use>
            </svg>
            Home
          </a>
        </li>
        <li  onClick={()=>{handleOnclick("Create Post")}}>
          <a href="#" className={`nav-link link-body-emphasis ${SelectTab==="Create Post" && "active" }`} >
            <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
              <use xlinkHref="#speedometer2"></use>
            </svg>
            Create Post
          </a>
        </li>
        {/* <li>
          <a href="#" className="nav-link link-body-emphasis">
            <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
              <use xlinkHref="#table"></use>
            </svg>
            What's New
          </a>
        </li>
        <li>
          <a href="#" className="nav-link link-body-emphasis">
            <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
              <use xlinkHref="#grid"></use>
            </svg>
            Chats
          </a>
        </li>
        <li>
          <a href="#" className="nav-link link-body-emphasis">
            <svg className="bi pe-none me-2" width="16" height="16" aria-hidden="true">
              <use xlinkHref="#people-circle"></use>
            </svg>
            Calling
          </a>
        </li> */}
      </ul>
      <hr />
      <div className="dropdown">
        <a
          href="#"
          className="d-flex align-items-center link-body-emphasis text-decoration-none dropdown-toggle"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <img
            src="https://github.com/mdo.png"
            alt=""
            width="32"
            height="32"
            className="rounded-circle me-2"
          />
          <strong>About Me</strong>
        </a>
        <ul className="dropdown-menu text-small shadow">
          <li><a className="dropdown-item" href="#">New project...</a></li>
          <li><a className="dropdown-item" href="#">Settings</a></li>
          <li><a className="dropdown-item" href="#">Profile</a></li>
          <li><hr className="dropdown-divider" /></li>
          <li><a className="dropdown-item" href="#">Sign out</a></li>
        </ul>
      </div>
    </div>
  

    </>
  )


}
export default Sidebar;