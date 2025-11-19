import React from 'react';

const Footer = () => {
    return (
        <div className="bg-white border-t border-gray-200">
            {/* Top Section */}
            <div className='container mx-auto py-10 px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 border-b border-gray-300'>

                {/* Logo & Info */}
                <div className='flex flex-col items-start gap-4'>
                    <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/logo.svg" alt="logo" className='w-36' />
                    <p className='text-gray-600 text-sm'>Awesome grocery store website template</p>

                    <div className='flex items-start gap-2 text-sm text-gray-700'>
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-location.svg" alt="" className='w-5 h-5' />
                        <p><span className='font-semibold'>Address:</span> 5171 W Campbell Ave, Kent, Utah 53127</p>
                    </div>

                    <div className='flex items-center gap-2 text-sm text-gray-700'>
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-contact.svg" alt="" className='w-5 h-5' />
                        <p><span className='font-semibold'>Call Us:</span> 01914106079</p>
                    </div>

                    <div className='flex items-center gap-2 text-sm text-gray-700'>
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-email-2.svg" alt="" className='w-5 h-5' />
                        <p><span className='font-semibold'>Email:</span> anisur2004r@gmail.com</p>
                    </div>

                    <div className='flex items-center gap-2 text-sm text-gray-700'>
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-clock.svg" alt="" className='w-5 h-5' />
                        <p><span className='font-semibold'>Hours:</span> 10:00 - 18:00, Mon - Sat</p>
                    </div>
                </div>

                {/* Company */}
                <div>
                    <h2 className='text-lg font-semibold mb-4'>Company</h2>
                    <ul className='flex flex-col gap-2 text-gray-600 text-sm'>
                        <li>About Us</li>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Contact Us</li>
                        <li>Support Center</li>
                        <li>Careers</li>
                    </ul>
                </div>

                {/* Account */}
                <div>
                    <h2 className='text-lg font-semibold mb-4'>Account</h2>
                    <ul className='flex flex-col gap-2 text-gray-600 text-sm'>
                        <li>Sign in</li>
                        <li>View Cart</li>
                        <li>My Wishlist</li>
                        <li>Track My Order</li>
                        <li>Help Ticket</li>
                        <li>Shipping Details</li>
                        <li>Compare Products</li>
                    </ul>
                </div>

                {/* Corporate */}
                <div>
                    <h2 className='text-lg font-semibold mb-4'>Corporate</h2>
                    <ul className='flex flex-col gap-2 text-gray-600 text-sm'>
                        <li>Become a Vendor</li>
                        <li>Affiliate Program</li>
                        <li>Farm Business</li>
                        <li>Farm Careers</li>
                        <li>Our Suppliers</li>
                        <li>Accessibility</li>
                        <li>Promotions</li>
                    </ul>
                </div>

                {/* Popular */}
                <div>
                    <h2 className='text-lg font-semibold mb-4'>Popular</h2>
                    <ul className='flex flex-col gap-2 text-gray-600 text-sm'>
                        <li>Milk & Flavoured Milk</li>
                        <li>Butter and Margarine</li>
                        <li>Eggs Substitutes</li>
                        <li>Marmalades</li>
                        <li>Sour Cream and Dips</li>
                        <li>Tea & Kombucha</li>
                        <li>Cheese</li>
                    </ul>
                </div>

                {/* Install App */}
                <div className='flex flex-col gap-4 text-gray-700 text-sm'>
                    <h2 className='text-lg font-semibold'>Install App</h2>
                    <p>From App Store or Google Play</p>

                    <div className='flex flex-wrap gap-3'>
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/app-store.jpg" alt="" className='w-28 rounded-md' />
                        <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/google-play.jpg" alt="" className='w-28 rounded-md' />
                    </div>

                    <p>Secured Payment Gateways</p>
                    <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/payment-method.png" alt="" className='w-40' />
                </div>
            </div>

            {/* Bottom Section */}
            <div className='container mx-auto flex flex-col md:flex-row items-center justify-between gap-6 py-6 px-4'>
                {/* Copyright */}
                <div className='text-center md:text-left text-gray-700 text-sm'>
                    <p>&copy; 2025 <span className='text-[#3BB77E] font-semibold'>Nest</span> - HTML Ecommerce Template<br />All rights reserved.</p>
                </div>

                {/* Contact Numbers */}
                <div className='flex flex-col sm:flex-row items-center gap-4'>
                    <div className='flex items-center gap-2'>
                        <img className='w-8' src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/phone-call.svg" alt="" />
                        <div>
                            <h1 className='text-lg font-bold text-[#3BB77E]'>01324802557</h1>
                            <p className='text-xs text-gray-600'>Working 8:00 - 22:00</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <img className='w-8' src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/phone-call.svg" alt="" />
                        <div>
                            <h1 className='text-lg font-bold text-[#3BB77E]'>01914106079</h1>
                            <p className='text-xs text-gray-600'>24/7 Support Center</p>
                        </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className='text-center md:text-right'>
                    <div className='flex justify-center md:justify-end gap-2 mb-2'>
                        <p className='font-semibold text-sm'>Follow Us:</p>
                        {["facebook", "twitter", "instagram", "pinterest", "youtube"].map((icon, i) => (
                            <img
                                key={i}
                                className='bg-[#3BB77E] w-7 h-7 p-1 rounded-full cursor-pointer hover:opacity-80 transition'
                                src={`https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-${icon}-white.svg`}
                                alt={icon}
                            />
                        ))}
                    </div>
                    <p className='text-xs text-gray-600'>Up to 15% discount on your first subscribe</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;
