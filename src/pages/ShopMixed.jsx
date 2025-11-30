import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import mixeditems from '../data/mixeditems'

const ShopMixed = () => {
    let {mixedid}=useParams()
    let mixeddata=mixeditems.map(ele=>ele.id==mixedid)
    const {id,title,description, price,rating,image,category, tags,calories, available}=mixeddata
    let navigate=useNavigate()
  return (
    <>
    <div className="container p-5">
    <h4 className='card-title fs-3'>{title}</h4>
        <p className="card-text fs-5">{description}</p>
        <p className="card-text fs-5">{category}</p>
        <p className="card-text fs-5">Calories:{calories}</p>
        <p className="card-text fs-5">{available?"Available":"Out of Stock"}</p>
         <p className="card-text text-warning ">${price}</p>
         <p className="card-text">{rating}⭐⭐⭐⭐</p>
         {/* <div className="card-text bg-success">{tags.map((t ,index)=>( <p key={index}>{t}</p>))}</div> */}
        <button className='btn btn-outline-danger' onClick={()=>navigate("/store/sweet")}>Home</button>
        </div>
    </>
  )
}

export default ShopMixed