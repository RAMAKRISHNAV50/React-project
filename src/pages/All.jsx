import React from 'react'
import allitems from '../data/allitems'
import AllCard from '../component/ui/AllCard'

const All = () => {
  return (
    <>
       <div className="container">
        <div className="row">
            {
                allitems.map((ele)=><AllCard {...ele}/>)
            }
        </div>
       </div>
    </>
  )
}

export default All