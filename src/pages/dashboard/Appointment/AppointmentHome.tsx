import moment from "moment";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Popup from "reactjs-popup";
import 'reactjs-popup/dist/index.css';

export default function AppointmentHome() {
    const navigate = useNavigate();

    const [option, setOption] = useState("toCome");

    const handleMakeAppointment = () => {
        navigate("/dashboard/appointment/speciality");
    };

    return (
        <div>
            <div className="flex flex-col lg:w-full w-[928px] h-[50px] justify-between sm:flex-row sm:items-center mt-[16px] gap-[12px] sm:gap-0">
                <div className="flex gap-[10px]  sm:w-[222px] h-[52px] justify-center sm:justify-start">
                    <button
                        className={`w-[106px] h-[48px] ${option === 'toCome' ? 'bg-[#A9C7DD] text-white' : ''
                            } pr-[24px] pl-[24px] pt-[10px] pb-[10px] text-[14px] rounded-[10px] gap-[8px] border-[2px] border-[#A9C7DD]`}
                        onClick={() => setOption('toCome')}
                    >
                        <div className="w-[58px] h-[20px] text-[#93AFA8]">To come</div>
                    </button>

                    <button
                        className={`w-[106px] h-[48px] ${option !== 'toCome' ? 'bg-[#A9C7DD] text-white' : ''
                            } pr-[24px] pl-[24px] pt-[10px] pb-[10px] text-[14px] rounded-[10px] gap-[8px] border-[2px] border-[#A9C7DD]`}
                        onClick={() => setOption('passes')}
                    >
                        <div className="w-[58px] h-[20px] text-[#93AFA8]">Passes</div>
                    </button>
                </div>

                <button
                    className="flex w-[258px] h-[48px] rounded-[10px] gap-[8px] bg-[#85B1F8] items-center justify-center self-center sm:self-auto"
                    onClick={handleMakeAppointment}
                >
                    <div className="w-[24px] h-[24px]">
                        <img src="/plus.svg" alt="Date Icon" />
                    </div>
                    <div className="w-[166px] h-[20px] text-white text-[16px] font-[500]">
                        Make an appointment
                    </div>
                </button>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-[16px] w-full h-[50px]">
                <div className="card rounded-lg overflow-hidden shadow-lg  lg:w-full w-[455px] h-[283.5px] mt-[16px]">
                    <div className="flex lg:w-full w-[455px] h-[48px] bg-[#90B0D8B2]  pl-[15px] gap-[20px] items-center">
                        <div className="flex lg:w-full  w-[235px] h-[24px]  gap-[12px]">
                            <div className="w-[20px] h-[20px] ">
                                <img src="/card_calendar.svg" alt="Date Icon" />
                            </div>
                            <div className=" text-[16px] h-[24px] text-[#14235C] font-[500] ">
                                {moment(new Date()).format('dddd, MMMM Do')}
                            </div>
                        </div>

                        <div className="flex w-[74px] h-[20px] gap-[14px]">
                            <div className="w-[20px] h-[20px]  gap-[12px]">
                                <img src="/clock.svg" alt="Time Icon" />
                            </div>
                            <div className="w-[44px] h-[20px] font-[500] text-[#14235C] text-[14px] tracking-wide">
                                14h15

                            </div>
                        </div>

                        <div className="flex items-center">
                            <Popup
                                trigger={
                                    <div className="w-[50px] h-[48px] text-[#14235C] flex items-center justify-center">
                                        <img src="/three-dots-vertical.svg" alt="More Options" />
                                    </div>
                                }
                                modal
                                closeOnDocumentClick
                                overlayStyle={{ background: 'rgba(0, 0, 0, 0.4)' }}
                                contentStyle={{ borderRadius: '10px', width: '80%', maxWidth: '250px' }}
                            >
                                <div className="p-4 space-y-2 text-sm">
                                    <div className="tracking-wide">View prescription</div>
                                    <div className="tracking-wide">View history</div>
                                </div>
                            </Popup>
                        </div>
                    </div>

                    <div className="flex  gap-[12px] pt-[10px] pr-[16px] pb-[10px] pl-[16px]">
                        <div className="rounded-full ">
                            <img src="/profile.svg" alt="Profile" className="w-[40px] h-[40px]" />
                        </div>
                        <div className="flex flex-col lg:w-full w-[236px] h-[44px] ">
                            <div className=" text-[#14235C] tracking-wide font-[500] text-[16px]">
                                Dr. Ftoumata Binta Balade
                            </div>
                            <div className="text-[14px] text-[#93AFA8] tracking-wide ">General Practitioner</div>
                        </div>
                    </div>
                    <div className="lg:w-full w-[455px] h-[172px] pt-[8px] pb-[8px] pl-[16px] pr-[16px] gap-[8px]">
                        <div className="tracking-wide text-[#14235C] lg:w-full w-[423px] h-[62px] font-[500] text-[16px] pt-[10px] pb-[10px]  gap-[10px] ">
                            Type of consultation: General medicine follow-up consultation
                        </div>

                        <div className="lg:w-full w-[455px] h-[80px] gap-[40px]  ">
                            {option === 'toCome' ? (
                                <div className="pt-[10px] pb-[10px] md:pr-[48px] lg:pr-[10px] flex justify-end">
                                    <button className="font-[500] w-[119px] h-[48px] tracking-wide border-[2px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD]">
                                        Book again
                                    </button>
                                </div>
                            ) : (
                                // <div className="flex flex-col sm:flex-row justify-end gap-2 px-4 pb-4">
                                //     <button className="w-full sm:w-auto rounded-full text-sm font-bold text-blue-500 bg-white py-2 px-4 border-2 border-blue-100 tracking-wide">
                                //         Change the date
                                //     </button>
                                //     <button className="w-full sm:w-auto rounded-full text-sm font-bold text-blue-500 bg-white py-2 px-4 border-2 border-blue-100 tracking-wide">
                                //         Cancel
                                //     </button>
                                // </div>



                                <div className="flex pt-[10px] pb-[10px] pr-[48px] gap-[8px]">
                                    <div>
                                        <button className="font-[500] w-[152px] h-[48px] tracking-wide border-[2px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD] ">
                                            Change the date
                                        </button>
                                    </div>
                                    <div>
                                        <button className="font-[500] w-[92px] h-[48px] tracking-wide border-[1px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD]">
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="card rounded-lg overflow-hidden shadow-lg  lg:w-full w-[455px] h-[283.5px] mt-[16px]">
                    <div className="flex lg:w-full w-[455px] h-[48px] bg-[#90B0D8B2] gap-[20px] pl-[15px] items-center">
                        <div className="flex lg:w-full  w-[235px] h-[24px]  gap-[12px]">
                            <div className="w-[20px] h-[20px] ">
                                <img src="/card_calendar.svg" alt="Date Icon" />
                            </div>
                            <div className=" text-[16px] h-[24px] text-[#14235C] font-[500] ">
                                {moment(new Date()).format('dddd, MMMM Do')}
                            </div>
                        </div>

                        <div className="flex w-[74px] h-[20px] gap-[14px]">
                            <div className="w-[20px] h-[20px]  gap-[12px]">
                                <img src="/clock.svg" alt="Time Icon" />
                            </div>
                            <div className="w-[44px] h-[20px] font-[500] text-[#14235C] text-[14px] tracking-wide">
                                14h15

                            </div>
                        </div>

                        <div className="flex items-center">
                            <Popup
                                trigger={
                                    <div className="w-[50px] h-[48px] text-[#14235C] flex items-center justify-center">
                                        <img src="/three-dots-vertical.svg" alt="More Options" />
                                    </div>
                                }
                                modal
                                closeOnDocumentClick
                                overlayStyle={{ background: 'rgba(0, 0, 0, 0.4)' }}
                                contentStyle={{ borderRadius: '10px', width: '80%', maxWidth: '250px' }}
                            >
                                <div className="p-4 space-y-2 text-sm">
                                    <div className="tracking-wide">View prescription</div>
                                    <div className="tracking-wide">View history</div>
                                </div>
                            </Popup>
                        </div>
                    </div>

                    <div className="flex  gap-[12px] pt-[10px] pr-[16px] pb-[10px] pl-[16px]">
                        <div className="rounded-full ">
                            <img src="/profile.svg" alt="Profile" className="w-[40px] h-[40px]" />
                        </div>
                        <div className="flex flex-col lg:w-full w-[236px] h-[44px] ">
                            <div className=" text-[#14235C] tracking-wide font-[500] text-[16px]">
                                Dr. Ftoumata Binta Balade
                            </div>
                            <div className="text-[14px] text-[#93AFA8] tracking-wide ">General Practitioner</div>
                        </div>
                    </div>
                    <div className="lg:w-full w-[455px] h-[172px] pt-[8px] pb-[8px] pl-[16px] pr-[16px] gap-[8px]">
                        <div className="tracking-wide text-[#14235C] lg:w-full w-[423px] h-[62px] font-[500] text-[16px] pt-[10px] pb-[10px]  gap-[10px] ">
                            Type of consultation: General medicine follow-up consultation
                        </div>

                        <div className="lg:w-full w-[455px] h-[80px] gap-[40px]  ">
                            {option === 'toCome' ? (
                                <div className="pt-[10px] pb-[10px] md:pr-[48px] lg:pr-[10px] flex justify-end">
                                    <button className="font-[500] w-[119px] h-[48px] tracking-wide border-[2px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD]">
                                        Book again
                                    </button>
                                </div>
                            ) : (
                                // <div className="flex flex-col sm:flex-row justify-end gap-2 px-4 pb-4">
                                //     <button className="w-full sm:w-auto rounded-full text-sm font-bold text-blue-500 bg-white py-2 px-4 border-2 border-blue-100 tracking-wide">
                                //         Change the date
                                //     </button>
                                //     <button className="w-full sm:w-auto rounded-full text-sm font-bold text-blue-500 bg-white py-2 px-4 border-2 border-blue-100 tracking-wide">
                                //         Cancel
                                //     </button>
                                // </div>



                                <div className="flex pt-[10px] pb-[10px] pr-[48px] gap-[8px]">
                                    <div>
                                        <button className="font-[500] w-[152px] h-[48px] tracking-wide border-[2px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD] ">
                                            Change the date
                                        </button>
                                    </div>
                                    <div>
                                        <button className="font-[500] w-[92px] h-[48px] tracking-wide border-[1px] rounded-[100px] border-[#A9C7DD] text-[#A9C7DD]">
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}