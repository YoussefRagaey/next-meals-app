import { Meal } from '@/types/meal.type'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Showmeals({meals}:{meals:Meal[]}) {
  return <>
  {meals.map((meal:Meal)=><div key={meal.idMeal} className="lg:w-1/4 sm:w-100 md:w-1/2 rounded-2xl">
  <Link href={`/${meal.idMeal}`}>
      <div className="inner m-3 cursor-pointer relative overflow-hidden rounded-2xl group">
        <Image width={100} height={100} src={meal.strMealThumb} className="rounded-2xl w-100" alt={meal.strMeal} />
        <div className="absolute inset-0 bg-[rgba(255,255,255,0.5)] flex items-center translate-y-100 group-hover:translate-y-0 transition-all duration-700">
          <p className="text-black text-2xl font-bold ps-1">
            {meal.strMeal}
          </p>
        </div>
      </div>
  </Link>
    </div>
    )}
  </>
}
