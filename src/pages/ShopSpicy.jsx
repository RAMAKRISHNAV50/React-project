import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import spicyitems from '../data/spicyitems'

const ShopSpicy = () => {
    let {spicyid}=useParams()
    let spicydata=spicyitems.find(ele=>ele.id==spicyid)
    console.log(spicydata)
    let {id,title,description, price,rating,image,category, tags,calories, available}=spicydata
    let navigate=useNavigate()
  return (
    <>
    <div className="container p-5 d-flex justify-content-center bg-black">
      <div className="card ">
        <img src={image} alt="" />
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

export default ShopSpicy