import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import allitems from '../data/allitems'

const ShopAll = () => {
    let {foodid}=useParams()
    let alldata=allitems.find(ele=>ele.id==foodid)
    const {id,title,description, price,rating,image,category, tags,calories, available}=alldata
    let navigate=useNavigate()
  return (
    <>
    <div className="container p-5  text-center  shadow">
      <div className='card'>
      <img className='m-auto p-4' src={image} alt="" height={300} width={500}/>
    <h4 className='card-title fs-3'>{title}</h4>
        <p className="card-text fs-5">{description}</p>
        <p className="card-text fs-5">{category}</p>
        <p className="card-text fs-5">Calories:{calories}</p>
        <p className="card-text fs-5">{available?"Available":"Out of Stock"}</p>
         <p className="card-text text-warning ">${price}</p>
         <p className="card-text">{rating}⭐⭐⭐⭐</p>
         {/* <div className="card-text bg-success">{tags.map((t ,index)=>( <p key={index}>{t}</p>))}</div> */}
        <button className='btn btn-outline-danger mx-auto' onClick={()=>navigate("/store/sweet")}>Home</button>
        </div>
        </div>
    </>
  )
}

export default ShopAll