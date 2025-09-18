'use client'
import React, { useState } from 'react'
import { useSearchParams } from 'next/navigation';
import Link from 'next/link'
import TopNavThree from '@/components/Header/TopNav/TopNavThree'
import MenuJewelrySimplified from '@/components/Header/Menu/MenuJewelrySimplified'
import BreadcrumbProduct from '@/components/Breadcrumb/BreadcrumbProduct'
import Sidebar from '@/components/Product/Detail/Sidebar';
import Footer from '@/components/Footer/Footer'
import { ProductType } from '@/type/ProductType'
import productData from '@/data/Product.json'

const ProductSidebar = () => {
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
                <BreadcrumbProduct data={productData} productPage='sidebar' productId={productId} />
            </div>
            <Sidebar data={productData} productId={productId} />
            <Footer />
        </>
    )
}

export default ProductSidebar