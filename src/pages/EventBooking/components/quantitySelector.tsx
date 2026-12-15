import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function QuantitySelector({
    quantity,
    increaseQuantity,
    decreaseQuantity,
}: {
    quantity: number;
    increaseQuantity: () => void;
    decreaseQuantity: () => void;
}) {
    return (
        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-4 sm:px-5 lg:mt-6">
            <div>
                <p className="text-sm font-semibold text-gray-900 sm:text-base">
                    Quantity
                </p>

                <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                    Number of tickets
                </p>
            </div>

            <div className="flex items-center rounded-lg border border-gray-200 bg-white">
                <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity === 1}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center text-gray-500 transition hover:bg-gray-50 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
                >
                    <FontAwesomeIcon icon={faMinus} />
                </button>

                <span className="flex h-9 w-9 items-center justify-center border-x border-gray-200 text-sm font-semibold text-gray-900 sm:h-10 sm:w-10">
                    {quantity}
                </span>

                <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={quantity === 2}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center text-gray-500 transition hover:bg-gray-50 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
                >
                    <FontAwesomeIcon icon={faPlus} />
                </button>
            </div>
        </div>
    );
}

export default QuantitySelector;