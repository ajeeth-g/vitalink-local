import Card from "../Card";
import Button from "../Button";
import CardCarousel from "../ui/CardCarousel";

export default function TermsAndConditions() {
    return (
        <div className='flex flex-col items-center justify-between h-full w-full'>
            <div>
                <h4 className="text-white">Terms and Conditions</h4>
            </div>
            <div className='w-full'>
                <CardCarousel
                    autoPlay={false}
                    autoPlayInterval={4000}
                    showDots={true}
                >
                    <Card className="h-60">
                        <h5 className="font-semibold mb-2">Welcome to VitalLink</h5>
                        <p className="my-2">Your personal assistant for managing your health.</p>
                        <p className="my-2">Quickly access your medical records and recommendations.</p>
                        <p className="my-2">Press “Next” to learn more!</p>
                    </Card>
                    <Card className="h-60">
                        <h5 className="font-semibold mb-2">Your medical card — always within reach</h5>
                        <p className="my-2">Keep your medical history in one place and give doctors access for accurate diagnosis and treatment.</p>
                        <p className="my-2">🔒 Secure. Practical. Accessible.</p>
                    </Card>
                    <Card className="h-60">
                        <h5 className="font-semibold mb-2">We remember for you!</h5>
                        <p className="my-2">Medication reminders, scheduled appointments, and helpful health advice — all in one app.</p>
                        <p className="my-2">📅 Make sure you don’t forget anything!</p>
                    </Card>
                    <Card className="h-60">
                        <h5 className="font-semibold mb-2">Speak in any language</h5>
                        <p className="my-2">Our smart translator helps doctors and patients understand each other, even if they speak different languages.</p>
                        <p className="my-2">🌍 Health without borders!</p>
                    </Card>
                    <Card className="h-60">
                        <h5 className="font-semibold mb-2">VitalLink works even without internet!</h5>
                        <p className="my-2">Record your symptoms, save your records, and sync your data as soon as you’re connected.</p>
                        <p className="my-2">Your health always under control!</p>
                    </Card>
                </CardCarousel>
            </div>
        </div>
    )
}