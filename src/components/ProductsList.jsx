import React from 'react'
import { FaSquarePlus } from "react-icons/fa6";
import { FaSquareMinus } from "react-icons/fa6";
import { action } from "../redux/slices/cartSlice";
import { useDispatch, useSelector} from 'react-redux';

function ProductList(props) {
    const { productList } = props;
   
  return (
    <>
         { productList == null ? <h3> Loading...</h3> :
                    productList.map((product) => {
                        return (<div className="product" key={product.id}>
                            <img src={product.image} 
                                className='product_image' />
                            <div className="product_meta">
                                <p className="product_title">{product.title}</p>
                                <p className='Price'>$ {product.price}</p>
                            </div>
                            <div className="add_to_cart_container">
                            <FaSquareMinus fontSize="large" />
                                <div className="currentCartCount">
                               
                                </div>
                                <FaSquarePlus fontSize="large" />
                            </div>
                        </div>
                        )
                    })}
    </>
  )
}



export default ProductList