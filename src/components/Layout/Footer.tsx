import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-zinc-900 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">

                    {/* বাম পাশের অংশ: টেক্সট এবং ডাউনলোড বাটন */}
                    <div className="space-y-8">
                        <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
                            জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে।
                            বাঘ ভালুক তার জীবনযাত্রার পনেরো-আনা মূলধন নিয়ে আসে।
                        </p>

                        {/* সোশ্যাল আইকন সেট (প্লেসহোল্ডার হিসেবে) */}
                        <div className="flex gap-6 items-center">
                            <div className="w-5 h-5 bg-white cursor-pointer hover:opacity-80" />
                            <div className="w-5 h-5 bg-white cursor-pointer hover:opacity-80" />
                            <div className="w-5 h-5 bg-white cursor-pointer hover:opacity-80" />
                        </div>

                        {/* ডাউনলোড বাটন */}
                        <div className="flex items-center bg-emerald-800 w-fit p-3 rounded-md cursor-pointer hover:bg-emerald-700 transition-colors">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                                <div className="w-1 h-4 bg-emerald-800" /> {/* সিম্বলিক আইকন */}
                            </div>
                            <div>
                                <p className="text-xs font-semibold">নির্বাচনী এস্তেহার</p>
                                <p className="text-[10px] opacity-80">3.2 MB</p>
                            </div>
                        </div>
                    </div>

                    {/* ডান পাশের অংশ: অফিস কার্ড */}
                    <div className="bg-zinc-950 p-8 sm:p-10 rounded-[20px] border border-zinc-800">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-8">অফিস</h2>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-5 h-5 bg-emerald-800 mt-1 shrink-0" />
                                <p className="text-lg">ই-মেইল : info.pixelsdigital@gmail.com</p>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-5 h-5 bg-emerald-800 mt-1 shrink-0" />
                                <p className="text-lg">ফোন : +8801814140969</p>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-5 h-5 bg-emerald-800 mt-1 shrink-0" />
                                <p className="text-lg text-zinc-300">কাফরুল</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* নিচের কপিরাইট অংশ */}
                <div className="pt-8 border-t border-zinc-800 text-center">
                    <p className="text-zinc-500 text-sm">
                        © Copyright 2025. All Rights Reserved by Mamun Hasan
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;