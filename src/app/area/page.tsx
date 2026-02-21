import { areai } from '@/types/area.type';
import Link from 'next/link';
import React from 'react'

export default async function Area() {
    let response=await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
    let {meals}:{meals:areai[]}=await response.json()
    console.log(meals);
  
  return <>
  <div className="flex flex-wrap py-4">

  {meals.map((meal:areai)=><div key={meal.strArea} className="lg:w-1/4 sm:w-100 md:w-1/2 rounded-2xl">
      <Link href={`/area/${meal.strArea}`}>
      <div className="inner m-3 cursor-pointer text-center flex-col items-center relative rounded-2xl">
        <i className='fa-solid fa-house-laptop fa-4x text-white'></i>
        <p className='text-white py-2 text-2xl font-bold'>{meal.strArea}</p>
      </div>
      </Link>

    </div>
    )}
  </div>
  </>
}
