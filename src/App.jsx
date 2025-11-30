import React  from 'react'
import { Suspense } from 'react'
let Home=React.lazy(()=>import('./pages/Home'))
let About=React.lazy(()=>import('./pages/About'))
let Services =React.lazy(()=>import('./pages/Services'))
let Store =React.lazy(()=>import('./pages/Store'))
let Contact=React.lazy(()=>import('./pages/Contact'))
let PageNotFound=React.lazy(()=>import('./pages/PageNotFound'))
let All =React.lazy(()=>import('./pages/All'))
let Sweet=React.lazy(()=>import('./pages/Sweet'))
let Spicy=React.lazy(()=>import('./pages/Spicy'))
let Mixeditems =React.lazy(()=>import('./pages/Mixeditems'))
import ShopAll from './pages/ShopAll'
let ShopSweet=React.lazy(()=>import('./pages/ShopSweet'))
let ShopSpicy =React.lazy(()=>import('./pages/ShopSpicy'))
let ShopMixed =React.lazy(()=>import('./pages/ShopMixed'))
import Footer from './component/Footer'
import { Routes, Route } from 'react-router-dom'
import NavBar from './component/NavBar'

const App = () => {
  return (
    <>
      <NavBar />
      <Suspense fallback={<span>loading...</span>}></Suspense>
      <Routes>{/* decides what  page to render in the Browser at initial load */}
        <Route path='/' element={<Home />} />{/* helps in developing url path and helps to render the component of that path*/}
        <Route path='/about' element={<About />} />{/* helps in developing url path and helps to render the component of that path*/}
        <Route path='/services' element={<Services />} />{/* helps in developing url path and helps to render the component of that path*/}
        <Route path='/contact' element={<Contact />} />{/* helps in developing url path and helps to render the component of that path*/}
        {/* Nested Routing */}
        <Route path='/store' element={<Store />}>
          <Route index element={<All />} />
           {/* dynamic Routing */}
          <Route path='all' element={<All />} />
          <Route path='all/:foodid' element={<ShopAll />} />
          <Route path='sweet' element={<Sweet />} />
          <Route path='sweet/:sweetid' element={<ShopSweet />} />
          <Route path='spicy' element={<Spicy />} />
          <Route path='spicy/:spicyid' element={<ShopSpicy />} />
          <Route path='mixeditems' element={<Mixeditems />} />
          <Route path='mixeditems/:mixedid' element={<ShopMixed />} />
        </Route>
        {/* error handling in react routing */}
      <Route path='*' element={<PageNotFound/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App