import { useShallow } from "zustand/react/shallow";
import usePaymentStore from "../../../stores/paymentStore";
import { useEffect, useState } from "react";
import ErrorPaymentDialogue from "./errorPaymentDialogue";
import { CircularProgress } from "@mui/material";
import { useNavigationToEventTickets } from "../utils/navigationHook";
import AppSnackbar from "../../../components/ui/appSnackbar";

function PaymentButtons({ phoneNumber, ticketId, ticketQuantity, eventId }: { phoneNumber: string, ticketId: string | null, ticketQuantity: number, eventId: string }) {
    const { isSendingStkPush, isConfirmingPayment, stkPush, confirmPaymentError, stkPushError, stkSent, confirmPayment, resetPaidEvent } = usePaymentStore(
        useShallow(
            (state) => ({
                isSendingStkPush: state.isSendingStkPush,
                isConfirmingPayment: state.isConfirmingPayment,
                stkPush: state.stkPush,
                transId: state.transId,
                stkPushError: state.stkPushError,
                confirmPaymentError: state.confirmPaymentError,
                stkSent: state.stkSent,
                confirmPayment: state.confirmPayment,
                resetPaidEvent: state.resetPaidEvent,
            })
        )
    );

    const [showError, setShowError] = useState(false);

    const [errorTitle, setErrorTitle] = useState("Error");

    const [errorShown, setErrorShown] = useState<string | null>(null);

    const [snackbarOpen, setSnackbarOpen] = useState(false);

    const navigationToEventTickets = useNavigationToEventTickets();

    const closeDialog = () => {
        setShowError(false);
    };

    const handleConfirmPaymentErrorTitle = () => {
        setErrorTitle("Confirm Payment Error");
    };

    const stkPushErrorTitle = () => {
        setErrorTitle("Pay Now Error");
    };

    useEffect(() => {
        resetPaidEvent();
    }, [resetPaidEvent]);

    const handleStkPush = async() => {
        if (stkSent) {
            setShowError(true);
            setErrorShown("A prompt has already been sent to your phone. Please confirm Payment");
            stkPushErrorTitle();
            return;
        }

        if (!ticketId) {
            setShowError(true);
            setErrorShown("Please Select a ticket before paying for a ticket");
            stkPushErrorTitle();
            return;
        }

        if (!phoneNumber) {
            setShowError(true);
            setErrorShown("Please Enter Phone number");
            stkPushErrorTitle();
            return;
        }

        const success = await stkPush(ticketId, ticketQuantity, phoneNumber);

        if (success) {
            setSnackbarOpen(true);
        }
    };

    const handleConfirmPayment = async () => {
        if (!stkSent) {
            setShowError(true);
            setErrorShown("Please pay for the ticket before confirming payment");
            handleConfirmPaymentErrorTitle();
            return;
        }

        setSnackbarOpen(false);

        const success = await confirmPayment();

        if (!success) {
            setShowError(true);
            setErrorShown("Something unexpected happened, please try again");
            handleConfirmPaymentErrorTitle();
            return;
        }

        navigationToEventTickets(eventId);
    };


    useEffect(() => {
        if (!stkPushError || !!confirmPaymentError) return;
        if (stkPushError) {
            stkPushErrorTitle();
        }

        if (confirmPaymentError) {
            handleConfirmPaymentErrorTitle();
        }

        setShowError(true);
        setErrorShown(stkPushError ?? confirmPaymentError ?? "Something wrong happened, please try again");
    }, [confirmPaymentError, stkPushError]);

    const isLoading = isSendingStkPush || isConfirmingPayment;

    return (
        <>
            <div className="mt-6 flex flex-col gap-3">
                <button
                    type="button"
                    onClick={handleStkPush}
                    disabled={isLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-medium text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSendingStkPush ? (
                        <>
                            <CircularProgress
                                size={20}
                                sx={{ color: "white" }}
                            />
                            Sending...
                        </>
                    ) : (
                        "Pay Now"
                    )}
                </button>

                <button
                    type="button"
                    onClick={handleConfirmPayment}
                    disabled={isLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-md border border-primary px-4 py-3 font-medium text-primary transition hover:bg-primary-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isConfirmingPayment ? (
                        <>
                            <CircularProgress
                                size={20}
                                sx={{ color: "#7C3AED" }}
                            />
                            Confirming...
                        </>
                    ) : (
                        "Confirm Payment"
                    )}
                </button>

                <AppSnackbar
                    open={snackbarOpen}
                    message="A Prompt has been sent to your phone"
                    severity='success'
                    onClose={() => setSnackbarOpen(false)}
                />

                <ErrorPaymentDialogue
                    showError={showError}
                    closeDialog={closeDialog}
                    error={errorShown}
                    title={errorTitle}
                />
            </div>
        </>
    );
}

export default PaymentButtons;