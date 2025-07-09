import moment from "moment";
import { useState } from "react";

export default function Appointment() {

    const [option, setOption] = useState('toCome')
    return (
        <>
            <div className="flex items-center space-x-2">
                <div>
                    <img src="/icons8-home.svg" alt="Vitalink Logo" className="w-6 h-6" />
                </div>
                <div>
                    Home
                </div>
                <div>
                    <img src="/chevron-right.svg" alt="Vitalink Logo" className="w-2 h-2 text-gray-400" />
                </div>
                <div className="text-gray-400">
                    Appointment
                </div>
            </div>
            <div className="border border-gray-300"></div>
            <div className="flex justify-between items-center space-x-2">
                <button className={`w-32 rounded-lg ${option == 'toCome' ? 'bg-blue-950 text-white' : ''} border-2 border-gray-600 text-gray-400 py-2 px-4`} onClick={() => setOption('toCome')}>
                    To come
                </button>
                <button className={`w-32 rounded-lg text-gray-400 ${option == 'passes' ? 'bg-blue-950 text-white ' : 'border-2 border-gray-600'} py-2 px-4`} onClick={() => setOption('passes')}>
                    Passes
                </button>
                <button className="w-64 rounded-lg text-white bg-blue-300 py-2 px-4 ml-auto">
                    + Make an appointment
                </button>
            </div>

                <>
                    <div className="w-[26rem] rounded overflow-hidden shadow-lg rounded-lg w-96 mt-5">
                        <div className="flex justify-around bg-blue-200 py-2">
                            <div className="flex">
                                <div className=" flex items-center">
                                    <img src="/calendar-fill.svg" alt="Vitalink Logo" className="w-5 h-5" />
                                </div>
                                <div className="mx-2 text-sm flex items-center">
                                    {moment(new Date()).format('dddd, MMMM Do')}
                                </div>
                            </div>
                            <div className="flex  text-sm flex items-center">
                                <div>
                                    <img src="/clock.svg" alt="Vitalink Logo" className="w-4 h-4 " />
                                </div>
                                <div className="mx-1">
                                    14h15
                                </div>
                            </div>
                            <div>
                                <img src="/three-dots-vertical.svg" alt="Vitalink Logo" className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="px-6 py-4">
                            <div className="flex">
                                <div className="rounded-full w-15 h-15 overflow-hidden">
                                    <img src="/profile.svg" alt="Profile" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <div className="font-bold text-md">Dr. Ftoumata Binta Balade</div>
                                    <div className=" text-gray-300 font-normal mb-2 text-sm">General Practioner</div>
                                </div>
                            </div>
                            <p className="text-gray-700 text-sm mt-4">
                                Type of consultation: General medicine follow-up consultation
                            </p>
                        </div>
                        {option == 'toCome' ?
                            <button className="mb-4 flex rounded-full text-sm text-blue-200 text-md font-bold bg-white-300 py-2 px-4 ml-auto border-2 border-blue-100 mr-2 ">
                                Book again
                            </button>
                            :
                            <div className="flex">
                                <button className="mb-4 rounded-full text-sm text-blue-200 text-md font-bold bg-white-300 py-2 px-4 ml-auto border-2 border-blue-100  ">
                                    Change the date
                                </button>
                                <button className="mb-4 rounded-full text-sm text-blue-200 text-md font-bold bg-white-300 py-2 px-4 mx-2 border-2 border-blue-100 mr-2 ">
                                    Cancel
                                </button>
                            </div>}
                    </div>
                </>
                
        </>
    );
}