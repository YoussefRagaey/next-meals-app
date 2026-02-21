"use client"
import { Meal } from '@/types/meal.type';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'

export default function Mealid({params}:{params:{mealid:string}}) {
const [meal, setMeal] = useState<Meal|null>(null)

function extractIngredients(meal: any) {
  const ingredients: { ingredient: string; measure: string }[] = []

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure?.trim() || "",
      })
    }
  }

  return ingredients
}


useEffect( () => {
    (async () => {
        let {mealid}=await params
        console.log(mealid);
        let respone=await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`)        
        let data:{meals:Meal[]}=await respone.json()
        console.log(data.meals[0]);
        setMeal(data.meals[0])
        console.log(meal);
    })();
}, [])


if (!meal) {
    return  <div className="h-screen flex justify-center items-center">
<div className="sk-circle">
  <div className="sk-circle1 sk-child"></div>
  <div className="sk-circle2 sk-child"></div>
  <div className="sk-circle3 sk-child"></div>
  <div className="sk-circle4 sk-child"></div>
  <div className="sk-circle5 sk-child"></div>
  <div className="sk-circle6 sk-child"></div>
  <div className="sk-circle7 sk-child"></div>
  <div className="sk-circle8 sk-child"></div>
  <div className="sk-circle9 sk-child"></div>
  <div className="sk-circle10 sk-child"></div>
  <div className="sk-circle11 sk-child"></div>
  <div className="sk-circle12 sk-child"></div>
</div>
  </div>
}

const ingredients = extractIngredients(meal)


  return <>
  <div className="w-[90%] ms-auto md:mx-auto text-white min-h-screen py-5 flex flex-col md:flex-row gap-5">
    <div className="md:w-1/3 w-full">
    <Image className='w-full rounded-2xl' src={`${meal?.strMealThumb}`} alt={`${meal?.strMeal}`} width={500} height={500}/>
    <h3 className='text-3xl font-semibold'>{meal?.strMeal}</h3>
    </div>
    <div className="md:w-2/3 w-full">
    <h3 className='text-3xl font-semibold'>Instructions</h3>
    <p className='py-2'>{meal?.strInstructions}</p>
    <h3 className='text-3xl font-semibold mb-2'>Area : {meal?.strArea}</h3>
    <h3 className='text-3xl font-semibold mb-2'>Category : {meal?.strCategory}</h3>
    <h3 className='text-3xl font-semibold mb-2'>Recipes : </h3>
    <ul className="flex flex-wrap">
  {ingredients.map((item, index) => (
    <li key={index} className="bg-[#cff4fc] p-2 text-[#055160] rounded-xl mx-1 mb-2">
        <p>{item.measure} {item.ingredient}</p>
    </li>
  ))}
</ul>

    <h3 className='text-3xl mb-4'>Tags : </h3>
        <a target='_blank' href={`${meal?.strSource}`} className='mx-1 px-3 py-3 rounded-xl transition-all bg-green-600 hover:bg-green-700'>Source</a>
        <a target='_blank' href={`${meal?.strYoutube}`} className='mx-1 px-5 py-3 rounded-xl transition-all bg-red-600 hover:bg-red-700'>Youtube</a>
    </div>
  </div>
  </>
}
