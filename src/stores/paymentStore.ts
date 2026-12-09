import { create } from "zustand";
import { getErrorMessage } from "../utils/getErrorMessage";
import type { ConfirmPayment } from "../models/payment";
import paymentService from "../services/paymentService";

interface PaymentState {
    isLoading: boolean;
    isSendingStkPush: boolean;
    isConfirmingPayment: boolean;
    freeEventBooked: boolean;
    error: string | null;
    stkPushError: string | null;
    confirmPaymentError: string | null;
    stkSent: boolean;
    transId: string | null;
    confirmedPayment: ConfirmPayment | null;

    confirmFreeEvent: (ticketId: string, ticketQuantity: number) => Promise<boolean>;
    stkPush: (ticketId: string, ticketQuantity: number, phoneNumber: string) => Promise<boolean>;
    confirmPayment: () => Promise<boolean>;
    resetFreeEvent: () => void;
    resetPaidEvent: () => void;

}

const usePaymentStore = create<PaymentState>()((set, get) => ({
    isLoading: false,
    isSendingStkPush: false,
    isConfirmingPayment: false,
    freeEventBooked: false,
    error: null,
    stkPushError: null,
    confirmPaymentError: null,
    stkSent: false,
    transId: null,
    confirmedPayment: null,
    confirmFreeEvent: async (ticketId: string, ticketQuantity: number) => {
        try {
            set({
                isLoading: true,
                freeEventBooked: false,
                error: null,
            });

            await paymentService.purchaseTicket(ticketId, ticketQuantity);

            set({
                isLoading: false,
                freeEventBooked: true,
                error: null,
            });

            return true;

        } catch (error) {
            set({
                isLoading: false,
                freeEventBooked: false,
                error: getErrorMessage(error),
            });

            return false;
        }
    },
    resetFreeEvent: () => {
        set({
            isLoading: false,
            freeEventBooked: false,
            error: null,
        });
    },
    stkPush: async (ticketId: string, ticketQuantity: number, phoneNumber: string) => {
        try {
            set({
                isSendingStkPush: true,
                stkPushError: null,
                stkSent: false,
                transId: null,
            });

            const paymentModel = await paymentService.purchaseTicket(ticketId, ticketQuantity, phoneNumber);

            set({
                isSendingStkPush: false,
                stkPushError: null,
                stkSent: true,
                transId: paymentModel.transId,
            });
            return true;
        } catch (error) {
            set({
                isSendingStkPush: false,
                stkPushError: getErrorMessage(error),
                stkSent: false,
                transId: null,
            });
            return false;
        }
    },
    confirmPayment: async () => {
        try {
            set({
                isConfirmingPayment: true,
                confirmPaymentError: null,
                confirmedPayment: null,
            });

            const transId = get().transId;

            if (!transId) {
                set({
                    isConfirmingPayment: false,
                    confirmPaymentError: "Something wrong happened, please try again",
                });
                return false;
            }

            const confirmedPaymentModel = await paymentService.confirmPayment(transId);

            set({
                isConfirmingPayment: false,
                confirmPaymentError: null,
                confirmedPayment: confirmedPaymentModel,
            });

            if (confirmedPaymentModel.status === "SUCCESS" && confirmedPaymentModel.attendee) {
                return true;
            } else {
                set({
                    confirmPaymentError: confirmedPaymentModel.error,
                });
                return false;
            }
        } catch (error) {
            set({
                isConfirmingPayment: false,
                confirmPaymentError: getErrorMessage(error),
                confirmedPayment: null,
            });

            return false;
        }
    },
    resetPaidEvent: () => {
        set({
            isSendingStkPush: false,
            stkPushError: null,
            confirmPaymentError: null,
            stkSent: false,
            transId: null,
            isConfirmingPayment: false,
            confirmedPayment: null,
        });
    },
}));

export default usePaymentStore;