import React from 'react';
import ProductCard from './ProductCard';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export const Allproduct = () => {
  const { products } = useAppContext(); 

  const [searchQuery, setSearchQuery] = useState("");
   const filteredItems = products.filter((item) =>
  item.name.toLowerCase().includes(searchQuery.toLowerCase())
);



  return (
    <div className='mt-16'>

<div class="grid grid-cols-2 gap-4">
  <div>
      <p className='text-2xl md:text-3xl font-medium'>All Product</p>
      </div>
 
  <div>
    <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
        <input className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" placeholder="Search products" 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        
        />
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.836 10.615 15 14.695" stroke="#7A7B7D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
            <path clip-rule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="#7A7B7D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"
            
            
            />
        </svg>
    </div>
  </div>
</div>
      
      
      <div>
       
         <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 mt-6 gap-6">
          {/* {products.length > 0 ? (
            products.map((product, index) => (
              <ProductCard key={index} product={product} />

            ))
          ) : (
            <p className="text-gray-500 col-span-full">Loading products...</p>
          )} */}

          {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
              <ProductCard key={index} product={item} />
          ))
        ) : (
          <li>No results found</li>
        )}
          
        </div>
       
       
      </div>
    </div>
  );
};
