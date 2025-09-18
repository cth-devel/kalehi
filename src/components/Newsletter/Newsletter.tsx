import React from 'react'

interface Props {
    props?: string
}

const Newsletter: React.FC<Props> = ({ props = "" }) => {
    return (
        <>
            <div className={`newsletter-block ${props}`}>
                <div className="container">
                    <div className="newsletter-main bg-linear rounded-[20px] py-[60px] px-8">
                        <div className="heading text-center">
                            <div className="heading3 text-white">Subscribe to Our Newsletter</div>
                            <div className="body1 text-white mt-3">Get the latest jewelry updates and exclusive offers</div>
                        </div>
                        <div className="form-newsletter flex items-center justify-center gap-4 mt-8 max-md:flex-col">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="h-12 px-4 rounded-lg border border-line caption2 flex-1 max-w-md"
                            />
                            <button className="button-main h-12 px-8">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Newsletter
