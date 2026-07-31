import React, { useState, useEffect, useCallback } from 'react';

function Practice() {
  const [products, setProducts] = useState([]);

  function ProductCard({ product }) {
    console.log(product);
    return (
      <div className="h-60 w-70 border rounded bg-grey100 p-2 ">
        <div className="flex flex-col gap-2">
          <div>{product.title}</div>
          <div>{product.price}</div>
          <div>{product.description}</div>
        </div>
      </div>
    );
  }

  const getProducts = async () => {
    try {
      let res = await fetch(
        `https://dummyjson.com/products?skip=${products.length}`
      );
      let json = await res.json();
      setProducts((prev) => [...prev, ...json.products]);
    } catch (err) {
      console.log(err);
    }
  };

  const handleScroll = useCallback(() => {
    if (
      window.scrollY + window.innerHeight >=
      document.body.scrollHeight - 100
    ) {
      getProducts();
    }
  }, [getProducts]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    getProducts();
  }, []);
  return (
    <div className="m-10">
      <span>Products</span>
      <div className="grid grid-cols-4 gap-4">
        {products?.map((product) => (
          <ProductCard product={product} />
        ))}
      </div>
    </div>
  );
}

export default Practice;
