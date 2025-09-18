'use client'
import React from 'react'
import { useSearchParams } from 'next/navigation';
import TopNavThree from '@/components/Header/TopNav/TopNavThree'
import MenuJewelrySimplified from '@/components/Header/Menu/MenuJewelrySimplified'
import BreadcrumbProduct from '@/components/Breadcrumb/BreadcrumbProduct'
import BoughtTogether from '@/components/Product/Detail/BoughtTogether';
import Footer from '@/components/Footer/Footer'
import productData from '@/data/Product.json'

const ProductBoughtTogether = () => {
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
                <BreadcrumbProduct data={productData} productPage='bought-together' productId={productId} />
            </div>
            <BoughtTogether data={productData} productId={productId} />
            <Footer />
        </>
    )
}

export default ProductBoughtTogether