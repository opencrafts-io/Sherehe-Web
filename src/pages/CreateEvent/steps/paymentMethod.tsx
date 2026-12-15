import {
    MenuItem,
    TextField,
    type SxProps,
    type Theme,
} from "@mui/material";
import CreateEventAs from "../components/createEventAs";
import type { PaymentType } from "../../../models/event";

export interface PaymentMethodProps {
    sxVariable: SxProps<Theme>;
    paymentType: PaymentType | null;
    paymentOptions: {
        value: PaymentType;
        label: string;
    }[];
    paybillNumber: string;
    accountReference: string;
    tillNumber: string;
    sendMoneyNumber: string;
    pochiNumber: string;
    hasAttemptedToContinue: boolean;

    setPaymentType: (value: PaymentType | null) => void;
    setPaybillNumber: (value: string) => void;
    setAccountReference: (value: string) => void;
    setTillNumber: (value: string) => void;
    setSendMoneyNumber: (value: string) => void;
    setPochiNumber: (value: string) => void;
}

function PaymentMethod({
    sxVariable,
    paymentType,
    paybillNumber,
    accountReference,
    tillNumber,
    sendMoneyNumber,
    pochiNumber,
    hasAttemptedToContinue,
    paymentOptions,
    setPaymentType,
    setPaybillNumber,
    setAccountReference,
    setTillNumber,
    setSendMoneyNumber,
    setPochiNumber,
}: PaymentMethodProps) {
    const isPaybillInvalid =
        hasAttemptedToContinue &&
        paymentType === "paybill" &&
        !paybillNumber.trim();

    const isPaybillChaaractersInvalid = paybillNumber.trim().length < 5 || paybillNumber.trim().length > 6;

    const isAccountReferenceInvalid =
        hasAttemptedToContinue &&
        paymentType === "paybill" &&
        !accountReference.trim();

    const isTillNumberInvalid =
        hasAttemptedToContinue &&
        paymentType === "till" &&
        !tillNumber.trim();

    const isTillNumberChaaractersInvalid = tillNumber.trim().length < 5 || tillNumber.trim().length > 6;


    const isPhoneNumberInvalid =
        hasAttemptedToContinue &&
        paymentType === "sendMoney" &&
        !sendMoneyNumber.trim();

    const isPhoneNumberChaaractersInvalid = sendMoneyNumber.trim().length !== 10;

    const isPochiNumberInvalid =
        hasAttemptedToContinue &&
        paymentType === "pochi" &&
        !pochiNumber.trim();

    const isPochiNumberChaaractersInvalid = pochiNumber.trim().length !== 10;


    const isPaymentTypeInvalid =
        hasAttemptedToContinue && !paymentType;

    return (
        <div className="space-y-5">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Payment Details
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                    Choose where you would like your event earnings
                    to be transferred.
                </p>
            </div>

            <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
                <p className="text-sm leading-6 text-purple-950">
                    <strong>How payments work</strong>
                    <br />
                    All ticket payments are received by us first.
                    We will then transfer your event earnings to
                    the payment method you select below, subject to
                    the applicable settlement process and fees.
                </p>
            </div>

            <div>
                <TextField
                    id="paymentType"
                    name="paymentType"
                    select
                    fullWidth
                    required
                    label="Please select a Payment Method"
                    sx={sxVariable}
                    value={paymentType ?? ""}
                    onChange={(event) =>
                        setPaymentType(
                            (event.target.value || null) as PaymentType | null,
                        )
                    }
                    error={isPaymentTypeInvalid}
                    helperText={
                        isPaymentTypeInvalid
                            ? "Please select a payment method."
                            : "Choose the method where your earnings should be sent."
                    }

                >
                    {paymentOptions.map((option) => (
                        <MenuItem
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
            </div>

            {paymentType === "paybill" && (
                <>
                    <div>
                        <TextField
                            id="paybillNumber"
                            name="paybillNumber"
                            fullWidth
                            required
                            sx={sxVariable}
                            value={paybillNumber}
                            onChange={(event) =>
                                setPaybillNumber(event.target.value)
                            }
                            label="Enter your paybill number"
                            error={isPaybillInvalid || isPaybillChaaractersInvalid}
                            helperText={
                                isPaybillInvalid
                                    ? "Paybill number is required." : isPaybillChaaractersInvalid ? "Paybill must be 5-6 digits"
                                        : ""
                            }
                        />
                    </div>

                    <div>
                        <TextField
                            id="accountReference"
                            name="accountReference"
                            fullWidth
                            required
                            sx={sxVariable}
                            value={accountReference}
                            onChange={(event) =>
                                setAccountReference(event.target.value)
                            }
                            label="Enter your account reference"
                            error={isAccountReferenceInvalid}
                            helperText={
                                isAccountReferenceInvalid
                                    ? "Account reference is required."
                                    : ""
                            }
                        />
                    </div>
                </>
            )}

            {paymentType === "till" && (
                <div>
                    <TextField
                        id="tillNumber"
                        name="tillNumber"
                        fullWidth
                        required
                        sx={sxVariable}
                        value={tillNumber}
                        onChange={(event) =>
                            setTillNumber(event.target.value)
                        }
                        label="Enter your till number"
                        error={isTillNumberInvalid || isTillNumberChaaractersInvalid}
                        helperText={
                            isTillNumberInvalid
                                ? "Till number is required." : isTillNumberChaaractersInvalid ? "Till number must be 5-6 digits"
                                    : ""
                        }
                    />
                </div>
            )}

            {paymentType === "sendMoney" && (
                <div>
                    <TextField
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        fullWidth
                        required
                        sx={sxVariable}
                        value={sendMoneyNumber}
                        onChange={(event) =>
                            setSendMoneyNumber(event.target.value)
                        }
                        label="Send Money Number"
                        placeholder="eg 0712345678"
                        error={isPhoneNumberInvalid || isPhoneNumberChaaractersInvalid}
                        helperText={
                            isPhoneNumberInvalid
                                ? "Phone number is required." : isPhoneNumberChaaractersInvalid ? "Phone number must be exactly 10 digits"
                                    : "Enter the phone number that will receive your earnings."
                        }
                    />
                </div>
            )}

            {paymentType === "pochi" && (
                <div>
                    <TextField
                        id="pochiNumber"
                        name="pochiNumber"
                        type="tel"
                        fullWidth
                        required
                        sx={sxVariable}
                        value={pochiNumber}
                        onChange={(event) =>
                            setPochiNumber(event.target.value)
                        }
                        label="Pochi La Biashara Number"
                        placeholder="eg 0712345678"
                        error={isPochiNumberInvalid || isPochiNumberChaaractersInvalid}
                        helperText={
                            isPochiNumberInvalid
                                ? "Pochi number is required." : isPochiNumberChaaractersInvalid ? "Pochi number must be exactly 10 digits"
                                    : "Enter the phone number registered to your Pochi account."
                        }
                    />
                </div>
            )}

            <CreateEventAs />
        </div>
    );
}

export default PaymentMethod;