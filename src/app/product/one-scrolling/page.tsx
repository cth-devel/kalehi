'use client'
import React from 'react'
import { useSearchParams } from 'next/navigation';
import TopNavThree from '@/components/Header/TopNav/TopNavThree'
import MenuJewelrySimplified from '@/components/Header/Menu/MenuJewelrySimplified'
import BreadcrumbProduct from '@/components/Breadcrumb/BreadcrumbProduct'
import Grouped from '@/components/Product/Detail/Grouped';
import Footer from '@/components/Footer/Footer'
import productData from '@/data/Product.json'

const ProductOneScrolling = () => {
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
                <BreadcrumbProduct data={productData} productPage='grouped' productId={productId} />
            </div>
            <Grouped data={productData} productId={productId} />
            <Footer />
        </>
    )
}

export default ProductOneScrolling