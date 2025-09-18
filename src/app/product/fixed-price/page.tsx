'use client'
import React from 'react'
import { useSearchParams } from 'next/navigation';
import TopNavThree from '@/components/Header/TopNav/TopNavThree'
import MenuJewelrySimplified from '@/components/Header/Menu/MenuJewelrySimplified'
import BreadcrumbProduct from '@/components/Breadcrumb/BreadcrumbProduct'
import FixedPrice from '@/components/Product/Detail/FixedPrice';
import Footer from '@/components/Footer/Footer'
import productData from '@/data/Product.json'

const ProductFixedPrice = () => {
    const searchParams = useSearchParams()
    let productId = searchParams.get('id')

    if (productId === null) {
        productId = '1'
    }

    return (
        <>
            <TopNavThree props="style-one bg-black" slogan="New customers save 10% with the code GET10" />
            <div id="header" className='relative w-full'>
                <MenuJewelrySimplified props="bg-white" />
                <BreadcrumbProduct data={productData} productPage='fixed-price' productId={productId} />
            </div>
            <FixedPrice data={productData} productId={productId} />
            <Footer />
        </>
    )
}

export default ProductFixedPrice