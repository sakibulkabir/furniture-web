import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-secondary-bg dark:bg-gray-900 text-black dark:text-white pt-20 pb-10">
            <div className="section-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 px-4 md:px-8">
                {/* Logo and Description */}
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">Risat</h2>
                    <p className="md:mr-12 text-gray-700 dark:text-gray-300">
                        OurCompany is dedicated to providing the best quality products to enhance your home and lifestyle. We combine style and comfort to transform your living spaces into modern sanctuaries.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li>
                            <a href="#" className="hover:text-primary transition-colors duration-300">About Us</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition-colors duration-300">Services</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition-colors duration-300">Contact</a>
                        </li>
                    </ul>
                </div>

                {/* Customer Care */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Customer Care</h3>
                    <ul className="space-y-2">
                        <li>
                            <a href="#" className="hover:text-primary transition-colors duration-300">FAQ</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition-colors duration-300">Returns</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-primary transition-colors duration-300">Support</a>
                        </li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                    <div className="flex flex-col space-y-2">
                        <a href="https://www.facebook.com/sakibul.kabir.risat" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-primary transition-colors duration-300">
                            <FaFacebookF /> <span>Facebook</span>
                        </a>
                        <a href="https://x.com/sakibulkabir90" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-primary transition-colors duration-300">
                            <FaTwitter /> <span>Twitter</span>
                        </a>
                        <a href="https://www.instagram.com/sakibul_kabir_risat/?hl=en" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-primary transition-colors duration-300">
                            <FaInstagram /> <span>Instagram</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="mt-12 section-container flex flex-col sm:flex-row justify-between items-center text-sm border-t border-gray-300 pt-4 gap-4 text-gray-600 dark:text-gray-400">
                <p>&copy; {new Date().getFullYear()} Sakibul Kabir Risat. All rights reserved.</p>
                <div className='flex gap-4'>
                    <Link to="/" className="hover:text-primary transition-colors duration-300">Terms & Conditions</Link>
                    <Link to="/" className="hover:text-primary transition-colors duration-300">Privacy Policy</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
