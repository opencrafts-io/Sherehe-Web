import { faCircleInfo, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function MpesaPhoneNumber({ phoneNumber, setPhoneNumber }: { phoneNumber: string, setPhoneNumber: (value: string) => void }) {
    return (
        <>
            <label htmlFor="mpesa" className="mb-2 block text-sm font-semibold text-gray-700">
                M-Pesa Phone Number
            </label>

            <div className="flex overflow-hidden rounded-xl border border-gray-300 bg-white transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">

                <div className="flex items-center px-3 text-gray-400">
                    <FontAwesomeIcon icon={faPhone} />
                </div>

                <div className="flex items-center border-l border-gray-200 px-3 text-sm font-medium text-gray-600">
                    +254
                </div>

                <input
                    id="mpesa"
                    type="tel"
                    placeholder="712 345 678"
                    maxLength={9}
                    inputMode="numeric"
                    value={phoneNumber}
                    onChange={(e) =>
                        setPhoneNumber(e.target.value)
                    }
                    className="min-w-0 flex-1 border-0 px-3 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0"
                />
            </div>

            <div className="mt-3 flex items-start gap-2 text-xs text-gray-500">
                <FontAwesomeIcon
                    icon={faCircleInfo}
                    className="mt-0.5 text-gray-400"
                />

                <p>
                    You'll receive an M-Pesa prompt on
                    this number to complete your payment.
                </p>
            </div>
        </>
    );
}

export default MpesaPhoneNumber;