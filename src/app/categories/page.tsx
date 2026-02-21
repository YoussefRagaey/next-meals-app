import { Categoery } from '@/types/categories.type';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default async function Categories() {


  let response=await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
  let {categories}:{categories:Categoery[]}=await response.json()
  console.log(categories);
  
  return <>
  <div className="flex flex-wrap">

  {categories.map((cate:Categoery)=><div key={cate.idCategory} className="lg:w-1/4 sm:w-100 md:w-1/2 rounded-2xl">
      <Link href={`/categories/${cate.strCategory}`}>
      <div className="inner m-3 cursor-pointer relative overflow-hidden rounded-2xl group">
        <Image width={100} height={100} src={cate.strCategoryThumb} className="rounded-2xl w-100" alt={cate.strCategory} />
        <div className="absolute inset-0 bg-[rgba(255,255,255,0.5)] text-center translate-y-100 group-hover:translate-y-0 transition-all duration-700">
          <p className="text-black text-2xl font-bold py-2">
            {cate.strCategory}
          </p>
          <p className="text-black text-lg ps-1">
            {cate.strCategoryDescription.split(" ").slice(0, 20).join(" ")}
          </p>
        </div>
      </div>
      </Link>

    </div>
    )}
  </div>

  </>
}
