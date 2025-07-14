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
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mt-4">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                    <button
                        className={`w-full sm:w-32 rounded-lg ${option === 'toCome' ? 'bg-blue-950 text-white' : ''
                            } border-2 border-gray-600 text-gray-400 py-2 px-4`}
                        onClick={() => setOption('toCome')}
                    >
                        To come
                    </button>

                    <button
                        className={`w-full sm:w-32 rounded-lg text-gray-400 ${option === 'passes' ? 'bg-blue-950 text-white' : 'border-2 border-gray-600'
                            } py-2 px-4`}
                        onClick={() => setOption('passes')}
                    >
                        Passes
                    </button>
                </div>

                <button
                    className="w-full sm:w-64 rounded-lg text-white bg-blue-300 py-2 px-4"
                    onClick={handleMakeAppointment}
                >
                    + Make an appointment
                </button>
            </div>

            <>
                <div className="w-full max-w-md rounded-lg overflow-hidden shadow-lg mt-5">
                    <div className="flex flex-col sm:flex-row sm:justify-around bg-blue-200 py-2 px-3 gap-2 sm:gap-0">
                        <div className="flex items-center justify-center sm:justify-start">
                            <img src="/calendar-fill.svg" alt="Date Icon" className="w-5 h-5" />
                            <div className="mx-2 text-sm">
                                {moment(new Date()).format('dddd, MMMM Do')}
                            </div>
                        </div>

                        <div className="flex items-center justify-center">
                            <img src="/clock.svg" alt="Time Icon" className="w-4 h-4" />
                            <div className="mx-1 text-sm tracking-wide">14h15</div>
                        </div>

                        <div className="flex items-center justify-center">
                            <Popup
                                trigger={
                                    <img
                                        src="/three-dots-vertical.svg"
                                        alt="More Options"
                                        className="w-4 h-4 cursor-pointer"
                                    />
                                }
                                modal
                                closeOnDocumentClick
                                overlayStyle={{ background: 'rgba(0, 0, 0, 0.4)' }}
                                contentStyle={{ borderRadius: '10px', width: '80%', maxWidth: '250px' }}
                            >
                                <div className="p-4 space-y-2 text-sm">
                                    <div className="tracking-wide">View prescription</div>
                                    <div className="border border-gray-200"></div>
                                    <div className="tracking-wide">View history</div>
                                </div>
                            </Popup>
                        </div>
                    </div>

                    <div className="px-4 py-4">
                        <div className="flex items-start gap-4">
                            <div className="rounded-full w-14 h-14 overflow-hidden flex-shrink-0">
                                <img src="/profile.svg" alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <div className="font-bold text-md text-[#14235C] tracking-wide">
                                    Dr. Ftoumata Binta Balade
                                </div>
                                <div className="text-gray-400 text-sm tracking-wide">General Practitioner</div>
                            </div>
                        </div>

                        <p className="text-gray-700 text-sm mt-4 tracking-wide">
                            Type of consultation: General medicine follow-up consultation
                        </p>
                    </div>

                    {option === 'toCome' ? (
                        <div className="px-4 pb-4">
                            <button className="w-full sm:w-auto flex justify-center rounded-full text-sm font-bold text-blue-500 bg-white py-2 px-4 border-2 border-blue-100  sm:ml-auto tracking-wide">
                                Book again
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col sm:flex-row justify-end gap-2 px-4 pb-4">
                            <button className="w-full sm:w-auto rounded-full text-sm font-bold text-blue-500 bg-white py-2 px-4 border-2 border-blue-100 tracking-wide">
                                Change the date
                            </button>
                            <button className="w-full sm:w-auto rounded-full text-sm font-bold text-blue-500 bg-white py-2 px-4 border-2 border-blue-100 tracking-wide">
                                Cancel
                            </button>
                        </div>
                    )}
                </div>
            </>

        </div>
    )
}