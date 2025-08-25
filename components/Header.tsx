import Image from 'next/image'
import React from 'react'
import { headerLogo } from "@/public/assets/images"
import { hamburger } from '@/public/assets/icons'
import Link from 'next/link'
import { NAV_LINKS } from '@/constants'

const Header = () => {
  return (
    <header className='padding-x py-8 absolute z-10 w-full'>
      <nav className='flex items-center justify-between max-container'>
        <Link href={"/"}>
          <Image
            src={headerLogo}
            width={150}
            height={50}
            alt='logo'
          />
        </Link>
        <ul className='flex-1 flex items-center justify-center gap-12 max-lg:hidden'>
          {NAV_LINKS.map((item) => (
            <Link key={item.label} href={item.href}
              className='font-montserrat leading-relaxed text-base text-slate-gray font-medium'
            >
              {item.label}
            </Link>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* Sign in button (desktop only) */}
          <Link
            href={"/"}
            className="px-4 py-2 rounded-full bg-primary font-semibold hidden lg:block"
          >
            Sign in
          </Link>

          {/* Hamburger (mobile only) */}
          <div className="lg:hidden">
            <Image src={hamburger} width={24} height={24} alt="hamburger" />
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header