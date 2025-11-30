import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import sweetitems from '../data/sweetitems'


const ShopSweet = () => {
    let {sweetid}=useParams()
    console.log(sweetid)
    let sweetdata=sweetitems.find(ele=>ele.id==sweetid)
    let {title,description, price,rating,image,category, tags,calories, available}=sweetdata
    console.log(sweetdata)
    let navigate = useNavigate()
  return (
    <>
    <div className="container p-5 d-flex justify-content-center bg-black">
      <div className="card p-2 mx-auto  ">
        <img src={image} alt="" height={300}/>
    <h4 className='card-title fs-3'>{title}</h4>
        <p className="card-text fs-5">{description}</p>
        <p className="card-text fs-5">{category}</p>
        <p className="card-text fs-5">Calories:{calories}</p>
        <p className="card-text fs-5">{available?"Available":"Out of Stock"}</p>
         <p className="card-text text-warning ">${price}</p>
         <p className="card-text">{rating}⭐⭐⭐⭐</p>
         {/* <div className="card-text bg-success">{tags.map((t ,index)=>( <p key={index}>{t}</p>))}</div> */}
        <button className='btn btn-outline-danger mx-auto ' onClick={()=>navigate("/store/sweet")}>Home</button>
      </div>
        </div>
    </>
  )
}

export default ShopSweet