'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation';

const Collection = () => {
    const router = useRouter()

    const handleCategoryClick = (category: string) => {
        router.push(`/shop/breadcrumb1?category=${category}`);
    };

    return (
        <>
            <div className="banner-block md:pt-20 pt-10">
                <div className="container">
                    <div className="list-banner grid lg:grid-cols-4 min-[480px]:grid-cols-2 gap-[30px]">
                        <div className="bg-black rounded-[20px] overflow-hidden h-full py-8 md:px-[30px] px-6 flex flex-col justify-center">
                            <div className="caption2 font-semibold text-green uppercase">2025 jewelry trends</div>
                            <div className="heading3 text-white mt-6">Kerala Gold Collection</div>
                            <div className="body1 text-white mt-3">Discover our exquisite handcrafted jewelry from the Venice of Kerala, featuring traditional designs with modern elegance that will make you shine on every occasion.</div>
                        </div>
                        <div className="banner-item relative bg-surface block rounded-[20px] overflow-hidden duration-500 cursor-pointer" onClick={() => handleCategoryClick('jewelry')}>
                            <div className="banner-img w-full h-full">
                                <Image
                                    src={'/images/downloaded/couple-celebrating-engagement-together.jpg'}
                                    width={1000}
                                    height={800}
                                    alt='Couple celebrating engagement with rings'
                                    className='w-full h-full object-cover duration-500'
                                />
                            </div>
                            <div className="banner-content absolute left-[30px] bottom-[30px]">
                                <div className="caption1">15 Products</div>
                                <div className="heading4">Rings</div>
                            </div>
                        </div>
                        <div className="banner-item relative bg-surface block rounded-[20px] overflow-hidden duration-500 cursor-pointer" onClick={() => handleCategoryClick('jewelry')}>
                            <div className="banner-img w-full h-full">
                                <Image
                                    src={'/images/downloaded/vertical-closeup-shot-female-wearing-silver-necklace-with-beautiful-lock-pendant.jpg'}
                                    width={1000}
                                    height={800}
                                    alt='Woman wearing silver necklace with lock pendant'
                                    className='w-full h-full object-cover duration-500'
                                />
                            </div>
                            <div className="banner-content absolute left-[30px] bottom-[30px]">
                                <div className="caption1">7 Products</div>
                                <div className="heading4">Necklaces</div>
                            </div>
                        </div>
                        <div className="banner-item relative bg-surface block rounded-[20px] overflow-hidden duration-500 cursor-pointer" onClick={() => handleCategoryClick('jewelry')}>
                            <div className="banner-img w-full h-full">
                                <Image
                                    src={'/images/downloaded/young-woman-wearing-chain-necklace.jpg'}
                                    width={1000}
                                    height={800}
                                    alt='Young woman wearing elegant jewelry'
                                    className='w-full h-full object-cover duration-500'
                                />
                            </div>
                            <div className="banner-content absolute left-[30px] bottom-[30px]">
                                <div className="caption1">12 Products</div>
                                <div className="heading4">Earrings</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Collection