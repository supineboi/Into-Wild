import {BiUpArrowCircle } from "react-icons/bi";
import { FaRegCopyright, FaLinkedin, FaGithub } from "react-icons/fa";
import { Link } from "react-router";
import { scrollTop } from "../utils/helpers";

export default function Footer() {
  return (
    <footer className="border-t border-wild-sand/20 pt-6 bg-wild-black text-wild-ivory px-6 md:px-12 lg:px-20 pt-16 pb-8">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center  pb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-5xl font-bold tracking-tighter">
              <img className="h-20 w-60" src="/logo.png" />
            </Link>

            <p className="mt-6 max-w-md text-wild-sand leading-relaxed">
              Discover the beauty of wildlife. Explore extraordinary
              creatures and reconnect with the natural world.
            </p>

            <p className="mt-8 text-sm uppercase tracking-[0.25em] text-wild-orange">
              Every species matters.
            </p>
          </div>
          {/* Social */}
          <div>
            <h3 className="text-sm uppercase tracking-widest mb-6 text-wild-sand">
              Follow Me
            </h3>

            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/justrahil" target="_blank">
                <FaLinkedin />
              </a>
              <a href="https://github.com/supineboi" target="_blank">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
        {/* Bottom bar */}
        <div className="border-t border-wild-sand/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="flex gap-1 justify-center items-center  text-sm text-wild-sand">
            <FaRegCopyright /> 
            <span>{new Date().getFullYear()} WILD. All rights reserved.</span>
          </p>

          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-wild-orange transition-colors"
          >
            Back to top
            <BiUpArrowCircle />
          </button>

          <p className="text-xs text-wild-sand tracking-wider">
            Made for the wild.
          </p>

        </div>
      </div>
    </footer>
  );
}
