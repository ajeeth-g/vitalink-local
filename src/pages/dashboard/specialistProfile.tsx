export default function SpecialityProfile() {
    return (
        <>
            <div className="flex justify-between ">
                <div className="flex gap-10">
                    <div className=" rounded-full ">
                        <img src="/profile.svg" alt="Profile" className="w-50 h-50  object-cover " />
                    </div>
                    <div className="flex flex-col justify-center items-center ">
                        <div className=" text-[20px] text-[#14235C]">Dr. Ftoumata Binta Balade</div>
                        <div className=" text-gray-300 mb-2 text-sm ">General Practioner</div>
                        <div>
                            <button className="w-64 mt-5 rounded-lg text-white bg-blue-300 py-2 px-4 ">
                                + Make an appointment
                            </button>
                        </div>

                    </div>
                </div>

                <div className="flex gap-10">
                    <div>
                        <img src="/share.png" className="w-10 h-10" alt="icon" />
                    </div>
                    <div>
                        <img src="/like.png" className="w-10 h-10" alt="icon" />
                    </div>
                </div>
            </div>
            <div className="flex gap-50 border-3 border-gray-200 bg-white rounded-xl">
                <div className="p-5">
                    <div className="flex gap-10 items-center">
                        <div>
                            <img src="/address.png" className="w-5 h-5" alt="icon" />
                        </div>
                        <div className=" text-[20px] text-[#14235C]">Addresses</div>
                    </div>
                    <div className=" text-[20px] text-[#14235C] mt-5">Ignace Deen Hospital, Republic Avenue, Conakry, Guinea</div>
                </div>
                <div className="p-5">
                    <div>
                        <div className="flex gap-10 items-center">
                            <div>
                                <img src="/phone.png" className="w-5 h-5" alt="icon" />
                            </div>
                            <div className=" text-[20px] text-[#14235C]">phone</div>
                            <div className=" text-[15px] text-[#14235C]">+224652587445</div>
                        </div>
                    </div>
                    <div className="flex gap-10 items-center mt-4">
                        <div>
                            <img src="/time.png" className="w-5 h-5" alt="icon" />
                        </div>
                        <div className=" text-[20px] text-[#14235C]">Working hours</div>
                        <div className=" text-[15px] text-[#14235C]">From 8 a.m. to 6 p.m.</div>
                    </div>
                </div>
            </div>

            <div className="flex gap-10 border-3 border-gray-200 bg-white rounded-xl">
                <div className="p-5">
                    <div className="flex gap-10 items-center">
                        <div>
                            <img src="/address.png" className="w-5 h-5" alt="icon" />
                        </div>
                        <div className=" text-[20px] text-[#14235C]">Prensentation</div>
                    </div>
                    <div className=" text-[15px] text-[#14235C] mt-5">I have extensive experience in my field, providing high-quality services to my patients. I graduated from renowned educational institutions and completed continuing education courses, which allows me to apply modern treatment methods. My approach to patients is to listen carefully, taking into account their individual characteristics, and offer the most effective solution. I strive to build trusting relationships </div>
                </div>
                <div className="p-5">
                    <div>
                        <div className="flex gap-10 items-center">
                            <div>
                                <img src="/phone.png" className="w-5 h-5" alt="icon" />
                            </div>
                            <div className=" text-[20px] text-[#14235C]">phone</div>
                            <div className=" text-[15px] text-[#14235C]">+224652587445</div>
                        </div>
                    </div>
                    <div className="flex gap-10 items-center mt-4">
                        <div>
                            <img src="/time.png" className="w-5 h-5" alt="icon" />
                        </div>
                        <div className=" text-[20px] text-[#14235C]">Working hours</div>
                        <div className=" text-[15px] text-[#14235C]">From 8 a.m. to 6 p.m.</div>
                    </div>
                </div>
            </div>

        </>
    )
}