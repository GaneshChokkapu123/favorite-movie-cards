import './css/App.css'
import MovieCard from './components/MovieCard'
import Home from './pages/Home';
import { Routes, Route} from 'react-router-dom';

import Favorites from './pages/Favorites';
import NavBar from './components/NavBar';

import { MovieProvider } from './contexts/MovieContext';
function App() {
  

  const movieNumber =2;

  return (
  
   <MovieProvider>

    <NavBar/>

     <main className='main-content'>
       <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/favorites" element={<Favorites/>}/>
       </Routes>
     </main>


   </MovieProvider>

  )
}


  // this just for reference it will be also inside the return app function only

  {/* {movieNumber===1?
    (<MovieCard movie={{title:"ganesh" , release_date:"2003"}}/>):(<MovieCard movie={{title:"gow" , release_date:"2004"}}/>)
  } */}


// function Text(){
//   return (
//     <div>
//       <p>Hello world</p>
//     </div>
//   )
// }

export default App
