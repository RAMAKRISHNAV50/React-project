import React from 'react'
import { Link } from 'react-router-dom'

const SpicyCard = (props) => {
  const {id,title,description, price,rating,image,category, tags,calories, available}=props
  return (
    <>
    <div className="col-12 col-sm-6 col-md-4 col-lg-4">
      <Link to={`/store/spicy/${id}`}>
        <div className="card border p-3 border-primary my-2">
        <img src={image} alt="" height={200}/>
        <h4 className='card-title fs-3'>{title}</h4>
        <p className="card-text fs-5">{description.slice(1,100)}...</p>
        <p className="card-text fs-5">{category}</p>
        <p className="card-text fs-5">Calories:{calories}</p>
        <p className="card-text fs-5">{available?"Available":"Out of Stock"}</p>
         <p className="card-text text-warning ">${price}</p>
         <p className="card-text">{rating}⭐⭐⭐⭐</p>
         {/* <div className="card-text bg-success">{tags.map((t ,index)=>( <p key={index}>{t}</p>))}</div> */}
        <button className='btn btn-outline-warning'>Buy Now</button>
        </div>
        </Link>
      </div>
    </>
  )
}

export default SpicyCard