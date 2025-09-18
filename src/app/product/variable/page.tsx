'use client'
import React from 'react'
import { useSearchParams } from 'next/navigation';
import TopNavThree from '@/components/Header/TopNav/TopNavThree'
import MenuJewelrySimplified from '@/components/Header/Menu/MenuJewelrySimplified'
import BreadcrumbProduct from '@/components/Breadcrumb/BreadcrumbProduct'
import VariableProduct from '@/components/Product/Detail/VariableProduct';
import Footer from '@/components/Footer/Footer'
import productData from '@/data/Product.json'

const ProductVariableProduct = () => {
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
                <BreadcrumbProduct data={productData} productPage='variable' productId={productId} />
            </div>
            <VariableProduct data={productData} productId={productId} />
            <Footer />
        </>
    )
}

export default ProductVariableProduct