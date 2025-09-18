import React from 'react'
import Image from 'next/image'

const Brand = () => {
    return (
        <>
            <div className="brand-block py-16">
                <div className="container">
                    <div className="heading text-center mb-12">
                        <div className="heading4 text-secondary">Trusted by Leading Jewelry Brands</div>
                    </div>
                    <div className="list-brand grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div key={item} className="brand-item flex items-center justify-center">
                                <div className="brand-img opacity-50 hover:opacity-100 transition-opacity duration-300">
                                    <Image
                                        src={`/images/brand/${item}.png`}
                                        width={120}
                                        height={60}
                                        alt={`Brand ${item}`}
                                        className="w-full h-auto"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Brand
