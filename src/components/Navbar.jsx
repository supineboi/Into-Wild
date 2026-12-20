import { useState } from "react";
import { Link, NavLink } from "react-router";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdCloseCircle } from "react-icons/io";
import { scrollTop } from "../utils/helpers";

export default function Navbar() {
  const [isMenu, setIsMenu] = useState(false);
  const onClickHandler = (val) => {
    scrollTop();
    setIsMenu(val);
  }
  return (
    <div className="fixed h-[--navbar-height] top-0 flex justify-between items-center lg:px-10 z-50 w-full pr-8 bg-wild-black">
        <Link to='/'>
          <img className="h-20 w-60" src="/logo.png" />
        </Link>
        <GiHamburgerMenu className="size-10 md:hidden" onClick={() => onClickHandler(true)}/>
        <div 
          className={`${!isMenu ? 'hidden' : 'flex'} md:flex flex-col top-0 h-screen fixed bg-wild-black md:top-auto md:h-auto md:bg-transparent w-screen md:relative md:flex-row lg:px-20 flex justify-center items-center gap-20 text-wild-sand`}>
          <IoMdCloseCircle onClick={() => onClickHandler(false)} className="text-wild-ivory size-8 md:hidden absolute top-5 right-5"/>
          <span>
            <NavLink onClick={() => onClickHandler(false)} className={({isActive}) => isActive ? 'text-wild-ivory': ''} to='/'>HOME</NavLink>
          </span>
          <span>
            <NavLink onClick={() => onClickHandler(false)} className={({isActive}) => isActive ? 'text-wild-ivory': ''} to='/discover'>DISCOVER</NavLink>
          </span>
          <span>
            <NavLink onClick={() => onClickHandler(false)} className={({isActive}) => isActive ? 'text-wild-ivory': ''} to='/mission'>OUR MISSION</NavLink>
          </span>
          <span>
            <NavLink onClick={() => onClickHandler(false)} className={({isActive}) => isActive ? 'text-wild-ivory': ''} to='/about'>ABOUT</NavLink>
          </span>
        </div>
    </div>
  )
}