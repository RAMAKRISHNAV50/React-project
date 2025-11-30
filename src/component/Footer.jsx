import React from 'react'
import "bootstrap-icons/font/bootstrap-icons.css"

const Footer = () => {
    return (
        <div>
            <footer>
                <div className="card bg-info fs-5 p-3 text-center">
                    <h1><a>@fastfood@gmail.com</a></h1>
                    <div className='d-flex justify-content-center '>
                        <i className="bi bi-facebook mx-2 "></i>
                        <i className="bi bi-instagram mx-2"></i>
                        <i className="bi bi-twitter mx-2"></i>
                        <i className="bi bi-youtube mx-2"></i>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Footer