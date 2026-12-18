import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { useNavigationToEventTickets } from "./utils/navigationHook";

function PaymentConfirmation() {
    const { id } = useParams();
    const navigationToEventTickets = useNavigationToEventTickets();

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (!id) return;
            navigationToEventTickets(id);
        }, 4000);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-purple-50 via-white to-indigo-50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl shadow-purple-100/60">

                {/* Success Icon */}
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 animate-success-pop">
                        <FontAwesomeIcon
                            icon={faCircleCheck}
                            className="text-green-600"
                            size="3x"
                        />
                    </div>
                </div>

                {/* Confirmation Message */}
                <h1 className="mb-3 text-2xl font-bold text-gray-900">
                    Payment Successful!
                </h1>

                <p className="mb-2 text-gray-600">
                    Your payment has been received successfully.
                </p>

                <p className="text-sm text-gray-500">
                    Your tickets are being prepared. Sit tight!
                </p>

                {/* Redirect Message */}
                <div className="mt-8 rounded-xl bg-purple-50 px-5 py-4">
                    <p className="text-sm font-medium text-purple-700">
                        Payment received! Redirecting you to your paid tickets.
                    </p>

                    <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-purple-100">
                        <div className="h-full w-full origin-left animate-progress rounded-full bg-purple-600" />
                    </div>
                </div>

                <p className="mt-5 text-xs text-gray-400">
                    Please wait a moment...
                </p>

            </div>
        </div>
    );
}

export default PaymentConfirmation;