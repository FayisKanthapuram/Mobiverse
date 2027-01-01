export const PAYMENT_UNAVAILABLE_MESSAGE =
  "Payment is currently unavailable. Please try again later.";

const INTERNAL_PAYMENT_ERROR =
  /abortTransaction|transaction.*(state|ended|abort)|razorpay|payment provider|gateway/i;

export const getUserFacingErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
  const message = error?.message || (typeof error === "string" ? error : "");

  if (INTERNAL_PAYMENT_ERROR.test(message)) {
    return PAYMENT_UNAVAILABLE_MESSAGE;
  }

  return message || fallback;
};

export const abortTransactionSafely = async (session) => {
  if (session?.inTransaction()) {
    await session.abortTransaction();
  }
};
