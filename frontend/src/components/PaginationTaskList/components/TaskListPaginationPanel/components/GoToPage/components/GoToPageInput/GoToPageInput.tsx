import React, {useState} from "react";
import {
    RESULT_VALIDATION_EMPTY,
    RESULT_VALIDATION_FAILED,
    RESULT_VALIDATION_SUCCESS,
    validateInputValue
} from "./utils/validateInputValue";
import styles from "./GoToPageInput.module.css";
import type {GoToPageInputPropsType} from "./types";

export const GoToPageInput = (props:GoToPageInputPropsType) => {
    const {currentPage, amountPages, setCurrentPage} = props;
    const [enteredValue, setEnteredValue] = useState<string | number>(currentPage);
    const [isInvalid, setIsInvalid] = useState(false);

    function onBlurHandler(str:string) {
        let number = +str;
        const validationResult = validateInputValue(number, amountPages);

        switch (validationResult) {
            case RESULT_VALIDATION_EMPTY:
                setEnteredValue(currentPage);
                setIsInvalid(false)
                break;
            case RESULT_VALIDATION_SUCCESS:
                setCurrentPage(number);
                setIsInvalid(false)
                break;
            case RESULT_VALIDATION_FAILED:
                setEnteredValue(number);
                setIsInvalid(true)
                break;
        }
    }


    return (
        <input
            type="number"
            min={1}
            max={amountPages}
            value={enteredValue}
            onFocus={() => setEnteredValue("")}
            onChange={(e) => setEnteredValue(e.target.value)}
            onBlur={(e) => onBlurHandler(e.target.value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') {
                    e.currentTarget.blur();
                }
            }}
            className={isInvalid ? `${styles.input} ${styles.error}` : `${styles.input}`}
        />
    )
}
