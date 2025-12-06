import React from 'react'
import { useFilterContext } from '../context/filterContext';

const Sort = () => {
    const {sorting} = useFilterContext()
  return (
    <div>
        <select name="sort" id="sort" onChange={(e) =>sorting(e.target.value)}>
        
            <option value="lowest">Price (lowest)</option>
<option value="highest">Price (highest)</option>
            <option value="a-z">a-z</option>
            <option value="z-a">z-a</option>
        </select>
    </div>
  )
}

export default Sort;