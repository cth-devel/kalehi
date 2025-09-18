'use client'
import React from 'react'
import Image from 'next/image';
import TopNavThree from '@/components/Header/TopNav/TopNavThree'
import MenuJewelrySimplified from '@/components/Header/Menu/MenuJewelrySimplified'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';
import Benefit from '@/components/Jewelry/Benefit'
import Newsletter from '@/components/Newsletter/Newsletter'
import Instagram from '@/components/Jewelry/Instagram'
import Brand from '@/components/Brand/Brand'
import Footer from '@/components/Footer/Footer'

const AboutUs = () => {
    return (
        <>
            <TopNavThree props="style-one bg-black" slogan="New customers save 10% with the code GET10" />
            <div id="header" className='relative w-full'>
                <MenuJewelrySimplified props="bg-transparent" />
                <Breadcrumb heading='About Us' subHeading='About Us' />
            </div>
            <div className='about md:pt-20 pt-10'>
                <div className="about-us-block">
                    <div className="container">
                        <div className="text flex items-center justify-center">
                            <div className="content md:w-5/6 w-full">
                                <div className="heading3 text-center">I{String.raw`'m`} obsessed with the jewelry collection at Kalehi - each piece tells a story of elegance and craftsmanship.</div>
                                <div className="body1 text-center md:mt-7 mt-5">At Kalehi, we believe jewelry is more than an accessory - it's an expression of your unique story. Founded in the heart of Kerala's backwaters, our artisans combine traditional craftsmanship with contemporary design to create pieces that celebrate life's most precious moments. From engagement rings that symbolize eternal love to statement necklaces that showcase your individuality, every piece in our collection is crafted with passion and precision.</div>
                            </div>
                        </div>
                        <div className="list-img grid sm:grid-cols-3 gap-[30px] md:pt-20 pt-10">
                            <div className="bg-img">
                                <Image
                                    src={'/images/other/about-us1.png'}
                                    width={2000}
                                    height={3000}
                                    alt='bg-img'
                                    className='w-full rounded-[30px]'
                                />
                            </div>
                            <div className="bg-img">
                                <Image
                                    src={'/images/other/about-us2.png'}
                                    width={2000}
                                    height={3000}
                                    alt='bg-img'
                                    className='w-full rounded-[30px]'
                                />
                            </div>
                            <div className="bg-img">
                                <Image
                                    src={'/images/other/about-us3.png'}
                                    width={2000}
                                    height={3000}
                                    alt='bg-img'
                                    className='w-full rounded-[30px]'
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Benefit props="md:pt-20 pt-10" />
            <Newsletter props="bg-green md:mt-20 mt-10" />
            <Instagram />
            <Brand />
            <Footer />
        </>
    )
}

export default AboutUs