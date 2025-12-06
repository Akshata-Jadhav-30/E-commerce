import React from 'react'
import { NavLink } from 'react-router-dom'
import "../../style/NavPage.scss"
const NavPage = () => {

    const list =[
  {
    link:"/",
    name:"HomePage",
  },
  {
    link:"/About",
    name:"About",
  },
  {
    link:"/Products",
    name:"Products",
  },
  {
    link:"/Contact",
    name:"Contact",
  },
 
  {
    link:"/Cart",
    name:"Cart",
  },

]
  return (
    <div>

         <div>
        <ul className='navpage-list ps-0'> 
        {/* d-flex flex-row m-0 */}
          {
            list.map((val,id)=>(
              <div key={id}>
                <li className='list'>
                  <NavLink className="navlink" to={val.link}>{val.name}</NavLink>
                </li>
              </div>
            ))
          }
        </ul>
      </div>

    </div>
  )
}

export default NavPage