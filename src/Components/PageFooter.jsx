import React from 'react'
import {
  Footer,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
} from "flowbite-react";
import { BsDribbble, BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";
import { FiSearch } from 'react-icons/fi';




function PageFooter() {
  return (
    <div>
       <Footer className='mt-5 !bg-teal-800' container>
      <div className="w-full">
        <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1">
          <div>
            <FooterBrand
              href="https://flowbite.com"
              src="./src/assets/gigmint.png"
              alt="Flowbite Logo"
              name="GigMint"
            />
          </div>
           <div className="flex items-center w-[350px] bg-white border border-teal-300 rounded-lg px-3 py-2 shadow-sm">
              <FiSearch className="text-teal-700 mr-2 text-lg" />
              <input
                type="text"
                placeholder="Search"
                className="w-full focus:border-teal-700  focus:!ring-teal-700 focus:outline-none text-teal-700 placeholder-teal-800"
              />
            </div>
          <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6">
            <div>
              <FooterTitle title="about" />
              <FooterLinkGroup col>
                <FooterLink href="#">Gigmint</FooterLink>
                <FooterLink href="#"> Freelancing</FooterLink>
                <FooterLink href="#"> Clients</FooterLink>

              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle title="Follow us" />
              <FooterLinkGroup col>
                <FooterLink href="#">Github</FooterLink>
                <FooterLink href="#">Linkedin</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle title="Legal" />
              <FooterLinkGroup col>
                <FooterLink href="#">Privacy Policy</FooterLink>
                <FooterLink href="#">Terms &amp; Conditions</FooterLink>
              </FooterLinkGroup>
            </div>
          </div>
        </div>
        <FooterDivider />
        <div className="w-full sm:flex sm:items-center sm:justify-between">
          <FooterCopyright href="#" by="GigMint" year={2022} />
          <div className="mt-4 flex space-x-6 sm:Tailwindmt-0 text-white sm:justify-center">
            <FooterIcon className='text-white' href="#" icon={BsFacebook} />
            <FooterIcon className='text-white' href="#" icon={BsInstagram} />
            <FooterIcon className='text-white' href="#" icon={BsTwitter} />
            <FooterIcon className='text-white' href="#" icon={BsGithub} />
            <FooterIcon className='text-white' href="#" icon={BsDribbble} />
          </div>
        </div>
      </div>
    </Footer>
    </div>
  )
}

export default PageFooter
