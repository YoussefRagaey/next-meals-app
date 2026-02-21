import { ingredienti } from '@/types/ingredient.type';
import Link from 'next/link';
import React from 'react'

export default async function Ingredients() {
      let response=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
      let {meals}:{meals:ingredienti[]}=await response.json()
      console.log(meals);
  
  return <>
  <div className="flex flex-wrap py-4">

  {meals.map((meal:ingredienti)=><div key={meal.idIngredient} className="lg:w-1/4 sm:w-100 md:w-1/2 rounded-2xl">
      <Link href={`/ingredients/${meal.strIngredient}`}>
      <div className="inner m-3 cursor-pointer text-center flex-col items-center relative rounded-2xl">
      <i className="fa-solid fa-drumstick-bite text-white text-5xl"></i>
        <p className='text-white py-2 text-2xl font-bold'>{meal.strIngredient}</p>
        <p className='text-white py-2 text-lg'>{meal.strDescription?.split(" ").slice(0, 15).join(" ")}</p>
      </div>
      </Link>

    </div>
    )}
  </div>
  </>
}
