import React,{useState} from "react";
import Header from './component/Header'
import Home from './component/Home'
import Menu from './component/Menu'
import Contact from './component/Contact'
function App(){
const [page, setpage]=useState('Home')
const Renderpage=()=>{
  switch(page){
    case 'Home':
        return <Home/>
    case 'Contact':
       return <Contact/>
    case 'Menu':
        return <Menu/>
    default:
        return <Home/> 
  }

}
return(
    <>
    <Header setpage={setpage}/>
    <div>
    {<Renderpage/>}
    </div>
    </>
)
}
export default App;