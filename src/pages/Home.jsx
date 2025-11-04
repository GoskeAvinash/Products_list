import React, { useState, useEffect } from 'react'
import { FaArrowAltCircleUp } from "react-icons/fa";
import { FaArrowAltCircleDown } from "react-icons/fa";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import ProductsList from '../components/ProductsList';
import Categories from '../components/Categories';
import { usePaginationContext } from '../contexts/PaginationContext';
import basicOps from '../utility/basicOps';

function Home() {
   
    const [searchTerm, setSearchTerm] = useState("");
       /* single source of truth for all the products*/
    const [products, setProducts] = useState([]);
    /* sort:0 : unsorted, 1: increasing order, -1:decreasing order*/
    const [sortDir,setSortDir] = useState(0);
    /* all the categories -> product*/
    const [categories,setCategories] = useState([]);
    /* currCategory : category group by your result */
    const [currCategory,setCurrCategory] = useState("All categories");
    
      const { pageSize,pageNum,
        setPageNum,
        setPageSize } = usePaginationContext();

    useEffect(() => {
        (async function () {
            const resp = await fetch(`https://fakestoreapi.com/products`)
            const productData = await resp.json();
           
            setProducts(productData);
        })()
    }, []);
   
    useEffect(()=>{
        (async function(){
            const resp = await fetch('https://fakestoreapi.com/products/categories');
            const categoriesData = await resp.json();
           
            setCategories(categoriesData);
        })()
    },[])

      const object = basicOps(products,searchTerm,sortDir,currCategory,pageNum,pageSize);
    const filteredSortedgroupByArr = object.filteredSortedgroupByArr;
    const totalPages = object.totalPages;
     



    return (
        <>
            <header className="nav_wrapper">
                <div className='search_sortWrapper'>
                    <input
                        className='search_input'
                        type="text"
                        value={searchTerm}
                        onChange={(e) => { setSearchTerm(e.target.value)
                    
                         }} />
                        <div className="icons_container">
                            <FaArrowAltCircleUp  style={{color:"white"}} fontSize="large"
                            onClick={()=>{setSortDir(1) 
                               
                            }}/>
                            <FaArrowAltCircleDown style={{color:"white"}} fontSize="large"
                            onClick={()=>{setSortDir(-1)
                                
                            }}/>
                        </div>
                </div>
                <div className="catagories_wrapper">
                   <Categories categories={ categories }
                               setCurrCategory={setCurrCategory}
                               ></Categories>
                </div>
            </header>

            <main className="product_wrapper">
               
               <ProductsList productList={ filteredSortedgroupByArr }></ProductsList>
            </main>
            <div className='pagination'>
                <button onClick={()=>{
                    if(pageNum == 1)
                        return 
                    setPageNum((pageNum)=>pageNum - 1);
                    }}
                    disabled={pageNum == 1 ? true : false}
                >
                    <MdKeyboardArrowLeft fontSize="large"></MdKeyboardArrowLeft>
                </button>
                <div className='pagenum'>
                    {pageNum}
                </div>
                <button onClick={()=>{
                    if (pageNum == totalPages)
                        return 
                    setPageNum((pageNum)=>pageNum + 1)
                    
                }}
                disabled = {pageNum == totalPages ? true : false}
                >
                    <MdKeyboardArrowRight fontSize="large">

                    </MdKeyboardArrowRight>
                </button>
            </div>
           
        </>

    )
}

export default Home