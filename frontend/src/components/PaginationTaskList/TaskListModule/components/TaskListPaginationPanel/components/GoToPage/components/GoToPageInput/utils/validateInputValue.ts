export const RESULT_VALIDATION_EMPTY = 'empty';
export const RESULT_VALIDATION_SUCCESS = 'success';
export const RESULT_VALIDATION_FAILED = 'failed';

export const validateInputValue = (enteredValue, amountPages) => {
    if (enteredValue == "") return RESULT_VALIDATION_EMPTY;
    if (enteredValue > amountPages || Math.floor(enteredValue) !== enteredValue || enteredValue < 0) {
        return RESULT_VALIDATION_FAILED
    }
    return RESULT_VALIDATION_SUCCESS;
}
