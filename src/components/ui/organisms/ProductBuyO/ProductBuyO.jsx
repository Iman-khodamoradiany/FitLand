import React from 'react'
import ProductBuyM from '../../molecules/ProductBuy/ProductBuyM'
import ProductBuyPercent from '../../molecules/ProductBuy/ProductBuyPercent'

function ProductBuyO() {
    return (
        <>
            <div className=' w-[100%] flex py-5  justify-center gap-6 '>
                <div className=' w-[35%] '>
                    <ProductBuyPercent />
                </div>

                <div className=' w-[65%] '>
                    <ProductBuyM />
                </div>
            </div>
        </>
    )
}

export default ProductBuyO
