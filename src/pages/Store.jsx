import React from 'react'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

const Store = () => {
  return (
    <>
    <div className="row">
      <ul className="nav nav-pills p-2 boarder justify-content-center my-3 w-50 mx-auto bg-warning">
        <li className="nav-item">
         <Link className="nav-link " to={'/store/all'}>All</Link>
        </li>
        <li className="nav-item">
         <Link className="nav-link" to={'/store/sweet'}>Sweet</Link>
        </li>
        <li className="nav-item">
         <Link className="nav-link" to={'/store/spicy'}>Spicy</Link>
        </li>
        {/* <li className="nav-item">
         <Link className="nav-link" to={'/store/mixeditems'}>Mixeditems</Link>
        </li> */}
      </ul>
      </div>
      <Outlet/>
    </>
  )
}

export default Store