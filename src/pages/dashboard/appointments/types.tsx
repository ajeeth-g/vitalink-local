export type Appointment = {
    date: string;
    time: string;
    doctor: string;
    speciality: string;
    status: string;
    reason: string;
    type: string;
    notes: string;
    id: number;
}

export type Specialist = {
    name: string;
    speciality: string;
    image: string;
    id: number;
}