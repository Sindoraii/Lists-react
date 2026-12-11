import React, {useRef, useState, useEffect} from "react";
import {PaginationBus} from "../../store";
import {checkFreeSpace} from "./utils/checkFreeSpace";
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import styles from "./TaskPerPage.module.css";
import {OptionsList} from "./components/OptionsList";
import {useContextWrapper} from "../../../../../common/hooks/useContextWrapper";

export const OPTIONS = [10, 50, 100, 500, 1000];
export const TaskPerPage: React.FC = () => {
    const {pagination} = useContextWrapper(PaginationBus);
    const select = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [direction, setDirection] = useState(null);

    useEffect(() => {
        document.addEventListener('click', handleOptionList);
        function handleOptionList(e) {
            if (isOpen) {
                setIsOpen(false);
            } else {
                if (select?.current.contains(e.target)) {
                    setIsOpen(true);
                    setDirection(() => checkFreeSpace(select.current, OPTIONS.length));
                }
            }
        }

        return () => document.removeEventListener('click', handleOptionList);
    }, [isOpen]);


    return (
        <div className={styles.container}>
            <label htmlFor='select-id' className={styles.label}>
                Task per page
            </label>
            <div
                ref={select}
                id='select-id'
                className={styles.select}
            >
                <div>{pagination.taskPerPage}</div>
                {!isOpen ? <KeyboardArrowDownRoundedIcon className={styles.arrowIcon}/>
                    : <KeyboardArrowUpRoundedIcon className={styles.arrowIcon}/>}
                {isOpen &&
                    <OptionsList
                        options={OPTIONS}
                        directions={direction}
                    />
                }
            </div>
        </div>
    )
}
