import { isEmpty } from "lodash";
import moment from "moment";
import { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";

const customStyles = {
    control: (provided: any) => ({
        ...provided,
        width: '454px',
        fontSize: '14px',
        fontWeight: 400,
        height: '62px',
        borderRadius: '10px',
    }),

    menu: (provided: any) => ({
        ...provided,
        width: '454px',
        
        display: 'flex',
        flexWrap: 'wrap',
        padding: '10px',
        gap: '10px',
        borderRadius: '10px',
        zIndex: 9999,
    }),

    menuList: (provided: any) => ({
        ...provided,
        display: 'flex',
        flexWrap: 'wrap',
        padding: 0,
    }),

    option: (provided: any, state: any) => ({
        ...provided,
        width: 'auto',
        borderRadius: '10px',
        border: '1px solid #ccc',
        fontWeight: 500,
        margin: '5px',
        cursor: 'pointer',
        display: 'inline-block',
        textAlign: 'center',
        color: state.data.isDisabled ? '#ccc' : '#333',
        backgroundColor: state.isSelected
            ? '#808080'
            : state.isFocused
                ? '#e6f0ff'
                : 'white',

    }),

    placeholder: (provided: any) => ({
        ...provided,
        color: '#14235C',
        letterSpacing: '1px'
    }),

    dropdownIndicator: (provided: any, state: any) => ({
        ...provided,
        color: '#14235C',
        fontSize: '18px',
        padding: '8px',
        ':hover': {
            color: '#14235C',
        },
    }),
};

const staticOptions = [
    { label: 'Select All', value: 'select_all' },
    { label: 'Default', value: 'default' },
];

const dynamicOptions = [
    { label: 'Player A', value: 'player_a' },
    { label: 'Player B', value: 'player_b' },
    { label: 'Player C', value: 'player_c' },
];

const allOptions = [...staticOptions, ...dynamicOptions];

export default function DateAppointment() {
    const navigate = useNavigate();
    const [selectedOptions, setSelectedOptions]: any = useState([]);
    const [hours, setHours]: any = useState();

    const start = moment().startOf('day');
    const end = moment().endOf('day');
    console.log('start' + start)
    console.log('end' + end)

    const now = moment();
    const hoursInDay = [];

    for (let hour = 0; hour < 24; hour++) {
        const time = moment().startOf('day').add(hour, 'hours');
        const label = time.format('HH:mm');

        hoursInDay.push({
            label,
            value: label,
            isDisabled: time.isBefore(now, 'hour'),
        });
    }

    const handleMakeAppointment = () => {
        navigate("/dashboard/appointment/confirm");
    };

    return (
        <div className=" ">
            <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-10 p-4">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 items-center">
                    <div className="rounded-full">
                        <img
                            src="/profile.svg"
                            alt="Profile"
                            className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-full"
                        />
                    </div>

                    <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
                        <div className="text-[18px] sm:text-[20px] text-[#14235C] font-semibold tracking-wide">
                            Dr. Ftoumata Binta Balade
                        </div>
                        <div className="text-gray-400 text-sm mb-2 tracking-wide">General Practitioner</div>
                    </div>
                </div>
            </div>
            <div className="text-[16px] sm:text-[15px] text-[#14235C]  tracking-wide h-[44px] w-[454px] font-[400]">
                Select the date
            </div>
            <Select
                name="players"
                options={hoursInDay}
                className="basic-multi-select"
                placeholder={moment(new Date()).format('dddd, MMMM Do')}
                classNamePrefix="select"
                styles={customStyles}
                value={selectedOptions}
                onChange={(selectedOptions, actionMeta) => {
                    setSelectedOptions(selectedOptions)
                }
                }
                components={{
                    IndicatorSeparator: () => null,

                }}
            />
            <div className="flex justify-end bottom-0 gap-4 ">
               <button className="flex w-[174px] h-[56px] rounded-[16px] text-gray-400 py-3 px-4 bg-[#90B0D8] justify-center items-center shadow-lg right-0 bottom-0 mr-2 mb-2" onClick={handleMakeAppointment}>
                   <div className="text-[#14235C] text-[20px] sm:text-[20px] tracking-wide">Continue</div>
               </button>
           </div>
        </div>
    )
}