'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import * as Icon from "@phosphor-icons/react/dist/ssr";
import { usePathname } from 'next/navigation';
import useLoginPopup from '@/store/useLoginPopup';
import useMenuMobile from '@/store/useMenuMobile';
import { useModalCartContext } from '@/context/ModalCartContext';
import { useModalWishlistContext } from '@/context/ModalWishlistContext';
import { useModalSearchContext } from '@/context/ModalSearchContext';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation'

interface Props {
    props: string
}

const MenuJewelrySimplified: React.FC<Props> = ({ props }) => {
    const pathname = usePathname()
    const { openLoginPopup, handleLoginPopup } = useLoginPopup()
    const { openMenuMobile, handleMenuMobile } = useMenuMobile()
    const [openSubNavMobile, setOpenSubNavMobile] = useState<number | null>(null)
    const { openModalCart } = useModalCartContext()
    const { cartState } = useCart()
    const { openModalWishlist } = useModalWishlistContext()
    const { openModalSearch } = useModalSearchContext()
    const [searchKeyword, setSearchKeyword] = useState('');
    const router = useRouter()

    const handleSearch = (value: string) => {
        router.push(`/search-result?query=${value}`)
        setSearchKeyword('')
    }

    const handleOpenSubNavMobile = (index: number) => {
        setOpenSubNavMobile(openSubNavMobile === index ? null : index)
    }

    const [fixedHeader, setFixedHeader] = useState(false)
    const [lastScrollPosition, setLastScrollPosition] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            setFixedHeader(scrollPosition > 0 && scrollPosition < lastScrollPosition);
            setLastScrollPosition(scrollPosition);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollPosition]);

    const handleCategoryClick = (category: string) => {
        router.push(`/shop/breadcrumb1?category=${category}`);
    };

    const handleTypeClick = (type: string) => {
        router.push(`/shop/breadcrumb1?type=${type}`);
    };

    return (
        <>
            <div className={`header-menu style-one ${fixedHeader ? ' fixed' : 'relative'} w-full md:h-[74px] h-[56px] ${props}`}>
                <div className="container mx-auto h-full">
                    <div className="header-main flex items-center justify-between h-full">
                        <div className="menu-mobile-icon lg:hidden flex items-center cursor-pointer" onClick={handleMenuMobile}>
                            <i className="icon-category text-2xl"></i>
                        </div>
                            <Link href={'/'} className='flex items-center lg:hidden'>
                                <div className="heading4">Kalehi Jewelry</div>
                            </Link>
                        <div className="form-search relative max-lg:hidden z-[1]">
                            <Icon.MagnifyingGlass
                                size={16}
                                className='absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer'
                                onClick={() => {
                                    handleSearch(searchKeyword)
                                }}
                            />
                            <input
                                type="text"
                                placeholder='Search jewelry...'
                                className=' h-10 rounded-lg border border-line caption2 w-full pl-9 pr-4'
                                value={searchKeyword}
                                onChange={(e) => setSearchKeyword(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchKeyword)}
                            />
                        </div>
                        <div className="menu-main h-full xl:w-full flex items-center justify-center max-lg:hidden xl:absolute xl:top-1/2 xl:left-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2">
                            <ul className='flex items-center gap-8 h-full'>
                                <li className='h-full'>
                                    <Link
                                        href="/"
                                        className={`text-button-uppercase duration-300 h-full flex items-center justify-center ${pathname === '/' ? 'active' : ''}`}
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li className='h-full'>
                                    <Link href="#!" className='text-button-uppercase duration-300 h-full flex items-center justify-center'>
                                        Jewelry
                                    </Link>
                                    <div className="mega-menu absolute top-[74px] left-0 bg-white w-screen">
                                        <div className="container">
                                            <div className="flex justify-between py-8">
                                                <div className="nav-link basis-2/3 grid grid-cols-4 gap-y-8">
                                                    <div className="nav-item">
                                                        <div className="text-button-uppercase pb-2">Rings</div>
                                                        <ul>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('ring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Engagement Rings
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('ring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Wedding Rings
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('ring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Fashion Rings
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('ring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Cocktail Rings
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="nav-item">
                                                        <div className="text-button-uppercase pb-2">Necklaces</div>
                                                        <ul>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('necklace')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Pendant Necklaces
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('necklace')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Chain Necklaces
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('necklace')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Statement Necklaces
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('necklace')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Layered Necklaces
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="nav-item">
                                                        <div className="text-button-uppercase pb-2">Earrings</div>
                                                        <ul>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('earring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Stud Earrings
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('earring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Hoop Earrings
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('earring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Drop Earrings
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('earring')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Chandelier Earrings
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="nav-item">
                                                        <div className="text-button-uppercase pb-2">Bracelets</div>
                                                        <ul>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('bracelet')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Chain Bracelets
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('bracelet')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Tennis Bracelets
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('bracelet')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Charm Bracelets
                                                                </div>
                                                            </li>
                                                            <li>
                                                                <div
                                                                    onClick={() => handleTypeClick('bracelet')}
                                                                    className={`link text-secondary duration-300 cursor-pointer`}
                                                                >
                                                                    Bangle Bracelets
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                                <div className="nav-banner basis-1/3">
                                                    <div className="banner-item relative bg-surface block rounded-[20px] overflow-hidden">
                                                        <div className="banner-img w-full h-full">
                                                            <Image
                                                                src={'/images/collection/category-jewelry1.png'}
                                                                width={400}
                                                                height={300}
                                                                alt='jewelry-banner'
                                                                className='w-full h-full object-cover'
                                                            />
                                                        </div>
                                                        <div className="banner-content absolute left-4 bottom-4">
                                                            <div className="caption1 text-white">New Collection</div>
                                                            <div className="heading4 text-white">Luxury Jewelry</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li className='h-full'>
                                    <Link href="/shop/breadcrumb1" className='text-button-uppercase duration-300 h-full flex items-center justify-center'>
                                        Shop
                                    </Link>
                                </li>
                                <li className='h-full px-4'>
                                    <Link href="/" className='flex items-center justify-center h-full'>
                                        <div className="logo-text text-3xl font-bold text-yellow-600 tracking-wider hover:text-yellow-500 transition-colors duration-300">
                                            KALEHI
                                        </div>
                                    </Link>
                                </li>
                                <li className='h-full'>
                                    <Link href="/blog" className='text-button-uppercase duration-300 h-full flex items-center justify-center'>
                                        Blog
                                    </Link>
                                </li>
                                <li className='h-full'>
                                    <Link href="/pages/about" className='text-button-uppercase duration-300 h-full flex items-center justify-center'>
                                        About
                                    </Link>
                                </li>
                                <li className='h-full'>
                                    <Link href="/pages/contact" className='text-button-uppercase duration-300 h-full flex items-center justify-center'>
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="header-actions flex items-center gap-4">
                            <div className="form-search relative lg:hidden z-[1]">
                                <Icon.MagnifyingGlass
                                    size={16}
                                    className='absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer'
                                    onClick={() => {
                                        handleSearch(searchKeyword)
                                    }}
                                />
                                <input
                                    type="text"
                                    placeholder='Search jewelry...'
                                    className=' h-10 rounded-lg border border-line caption2 w-full pl-9 pr-4'
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchKeyword)}
                                />
                            </div>
                            <div className="action-item cursor-pointer" onClick={openModalSearch}>
                                <Icon.MagnifyingGlass size={20} className='text-secondary' />
                            </div>
                            <div className="action-item cursor-pointer" onClick={openModalWishlist}>
                                <Icon.Heart size={20} className='text-secondary' />
                                <span className="count-wishlist absolute -top-1 -right-1 bg-red text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                                    {cartState.cartArray.length}
                                </span>
                            </div>
                            <div className="action-item cursor-pointer" onClick={openModalCart}>
                                <Icon.ShoppingCart size={20} className='text-secondary' />
                                <span className="count-cart absolute -top-1 -right-1 bg-red text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                                    {cartState.cartArray.length}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div id="menu-mobile" className={`lg:hidden ${openMenuMobile ? 'open' : ''}`}>
                <div className="menu-mobile-main">
                    <div className="menu-mobile-header">
                        <div className="menu-mobile-close" onClick={handleMenuMobile}>
                            <Icon.X size={24} />
                        </div>
                    </div>
                    <div className="menu-mobile-body">
                        <ul className="nav-mobile">
                            <li>
                                <Link href="/" className={`nav-item-mobile text-secondary duration-300 ${pathname === '/' ? 'active' : ''}`}>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <div className="nav-item-mobile text-secondary duration-300 cursor-pointer" onClick={() => handleOpenSubNavMobile(0)}>
                                    Jewelry
                                    <Icon.CaretDown size={16} className={`ml-1 transition-transform duration-300 ${openSubNavMobile === 0 ? 'rotate-180' : ''}`} />
                                </div>
                                <ul className={`sub-nav-mobile ${openSubNavMobile === 0 ? 'active' : ''}`}>
                                    <li>
                                        <div onClick={() => handleTypeClick('ring')} className="nav-item-mobile text-secondary duration-300 cursor-pointer">
                                            Rings
                                        </div>
                                    </li>
                                    <li>
                                        <div onClick={() => handleTypeClick('necklace')} className="nav-item-mobile text-secondary duration-300 cursor-pointer">
                                            Necklaces
                                        </div>
                                    </li>
                                    <li>
                                        <div onClick={() => handleTypeClick('earring')} className="nav-item-mobile text-secondary duration-300 cursor-pointer">
                                            Earrings
                                        </div>
                                    </li>
                                    <li>
                                        <div onClick={() => handleTypeClick('bracelet')} className="nav-item-mobile text-secondary duration-300 cursor-pointer">
                                            Bracelets
                                        </div>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <Link href="/shop/breadcrumb1" className={`nav-item-mobile text-secondary duration-300 ${pathname === '/shop' ? 'active' : ''}`}>
                                    Shop
                                </Link>
                            </li>
                            <li className="py-4">
                                <Link href="/" className="flex items-center justify-center">
                                    <div className="logo-text text-2xl font-bold text-yellow-600 tracking-wider hover:text-yellow-500 transition-colors duration-300">
                                        KALEHI
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className={`nav-item-mobile text-secondary duration-300 ${pathname === '/blog' ? 'active' : ''}`}>
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link href="/pages/about" className={`nav-item-mobile text-secondary duration-300 ${pathname === '/pages/about' ? 'active' : ''}`}>
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/pages/contact" className={`nav-item-mobile text-secondary duration-300 ${pathname === '/pages/contact' ? 'active' : ''}`}>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MenuJewelrySimplified
