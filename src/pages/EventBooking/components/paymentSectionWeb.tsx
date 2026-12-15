import PaymentButtons from "./paymentButtons";
import FreeTicketConfirmationButton from "./freeTicketConfirmationButton";
import MpesaPhoneNumber from "./mpesaPhoneNumber";

function PaymentSectionWeb({ phoneNumber, setPhoneNumber, isFreeEvent, ticketId, ticketQuantity, eventId }: { phoneNumber: string, setPhoneNumber: (value: string) => void, isFreeEvent: boolean, ticketId: string | null, ticketQuantity: number, eventId: string }) {
    return (
        <>
            {isFreeEvent ? (
                <div className="border-t border-gray-200 bg-gray-50/70 p-6">
                    {/* Section heading */}
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                            3
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                Complete Booking
                            </h2>

                            <p className="text-sm text-gray-500">
                                Your ticket is free. No payment is required.
                            </p>
                        </div>
                    </div>

                    {/* Booking information */}
                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                ✓
                            </div>

                            <div>
                                <p className="font-semibold text-gray-900">
                                    Free ticket
                                </p>

                                <p className="mt-1 text-sm text-gray-600">
                                    No payment is required. Click below to confirm
                                    your booking.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Book ticket */}
                    <FreeTicketConfirmationButton
                        ticketId={ticketId}
                        ticketQuantity={ticketQuantity}
                        eventId={eventId}
                    />
                </div>
            ) : (
                <div className="border-t border-gray-200 bg-gray-50/70 p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                            3
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                Payment
                            </h2>

                            <p className="text-sm text-gray-500">
                                Pay securely with M-Pesa
                            </p>
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <MpesaPhoneNumber phoneNumber={phoneNumber} setPhoneNumber={setPhoneNumber} />
                    </div>

                    {/* Payment button */}
                    <div className="mt-5">
                        <PaymentButtons
                            phoneNumber={phoneNumber}
                            ticketId={ticketId}
                            ticketQuantity={ticketQuantity}
                            eventId={eventId}
                        />
                    </div>
                </div>
            )}

        </>
    );
}

export default PaymentSectionWeb;