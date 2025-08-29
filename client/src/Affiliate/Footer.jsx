import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { MdEmail, MdPhone, MdPhoneIphone, MdReportProblem } from "react-icons/md";

export default function Footer() {
  return (
    <footer className=" text-gray-900 py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-blue-900">AffliatePartner
          </h2>
          <p className="mt-2">Find the code you want at the best price</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-blue-400"><FaFacebookF size={20} /></a>
            <a href="#" className="hover:text-blue-400"><FaTwitter size={20} /></a>
            <a href="#" className="hover:text-blue-400"><FaLinkedinIn size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-blue-900">Quick Links</h3>
          <ul className="mt-3 space-y-2">
            <li><a href="#" className="hover:text-blue-500">About Us</a></li>
            <li><a href="#" className="hover:text-blue-500">Blog</a></li>
            {/* <li>
              <a 
                href="#" 
                className="inline-block bg-blue-600 hover:bg-blue-500 text-white py-2 px-4 rounded-full mt-2"
              >
                Become Affiliate
              </a>
            </li> */}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-blue-900">Contact</h3>
          <ul className="mt-3 space-y-3">
            <li className="flex items-center space-x-2">
              <MdEmail className="text-blue-900" />
              <span>support@coddor.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <MdPhone className="text-blue-900" />
              <span>+1 800 123 4567</span>
            </li>
            <li className="flex items-center space-x-2">
              <MdPhoneIphone className="text-blue-900" />
              <span>+91 6371642750</span>
            </li>
            <li className="flex items-center space-x-2">
              <MdReportProblem className="text-blue-900" />
              <a href="#" className="hover:text-blue-500">Send us Your Problem</a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-blue-900">Newsletter</h3>
          <p className="mt-2 text-sm">Subscribe to get updates on new products and offers</p>
          <form className="mt-4 flex flex-col space-y-3">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-md bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-md"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-blue-900">
        <p>© 2025 Coddor. All rights reserved.</p>
      </div>
    </footer>
  );
}
