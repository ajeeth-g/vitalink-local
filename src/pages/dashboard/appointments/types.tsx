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
    summary: string;
    phone: string;
    workingHours: string;
    address: string;
    languages: string[];
    paymentMethods: string[];
    areasOfExpertise: string[];
}