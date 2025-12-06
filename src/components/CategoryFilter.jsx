import React from 'react'
import { useFilterContext } from '../context/filterContext';
import "../Default.scss"

const CategoryFilter = () => {
    const {updateCategory,categories,category} = useFilterContext()
  return (
    <div>
       {categories.map((cat, i) => (
        <div>
        <button key={i} onClick={() => updateCategory(cat)} 
        className={category === cat ?"active-catgegoryBtn-cls catgegoryBtn-cls":"catgegoryBtn-cls"}>
          {cat}
        </button>
        </div>
      ))}
    </div>
  )
}

export default CategoryFilter;