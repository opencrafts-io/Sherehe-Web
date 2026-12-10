import { useShallow } from "zustand/react/shallow";
import usePaymentStore from "../../../stores/paymentStore";
import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import ErrorPaymentDialogue from "./errorPaymentDialogue";
import { useNavigate } from "react-router-dom";

function FreeTicketConfirmationButton({ ticketId, ticketQuantity, eventId }: { ticketId: string | null, ticketQuantity: number, eventId: string }) {
    const { isLoading, confirmFreeEvent, resetFreeEvent, freeEventBooked, error } = usePaymentStore(
        useShallow(
            (state) => ({
                isLoading: state.isLoading,
                confirmFreeEvent: state.confirmFreeEvent,
                resetFreeEvent: state.resetFreeEvent,
                freeEventBooked: state.freeEventBooked,
                error: state.error,
            })
        )
    );

    const [showError, setShowError] = useState(false);

    const [errorShown, setErrorShown] = useState<string | null>(null);

    const navigate = useNavigate();

    useEffect(() => {
        resetFreeEvent();
    }, [resetFreeEvent]);

    useEffect(() => {
        if (!error) return;

        setShowError(true);
        setErrorShown(error ?? "An error occurred");
    }, [error]);

    const closeDialog = () => {
        setShowError(false);
    };

    const handleBookTicket = async () => {
        if (!ticketId) {
            setShowError(true);
            setErrorShown("An error occurred");
            return;
        }

        const success = await confirmFreeEvent(ticketId!, ticketQuantity);

        if (success) {
            navigate(`/event/${eventId}/free-ticket-booked`);
        }
    };

    return (
        <>
            <div className="mt-6">
                <button
                    type="button"
                    onClick={handleBookTicket}
                    disabled={isLoading || freeEventBooked}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? (
                        <>
                            <CircularProgress
                                size={20}
                                sx={{ color: "white" }}
                            />
                            Booking...
                        </>
                    ) : (
                        "Book Ticket"
                    )}
                </button>

                {/* Error Dialog */}
                <ErrorPaymentDialogue
                    showError={showError}
                    closeDialog={closeDialog}
                    error={errorShown}
                    title="Booking Failed"
                />
            </div>
        </>
    );
}

export default FreeTicketConfirmationButton;