import {useRef, useState, useEffect, useCallback} from "react";
import {PaginationBus} from "../../store";
import {checkFreeSpace} from "./utils/checkFreeSpace";
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import styles from "./TaskPerPage.module.css";
import {OptionsList} from "./components/OptionsList";
import {useContextWrapper} from "../../../../../common/hooks/useContextWrapper";

export type DirectionType = 'up' | 'down' ;
export const OPTIONS = [10, 50, 100, 500, 1000];
export const TaskPerPage = () => {
    const {pagination} = useContextWrapper(PaginationBus);
    const select = useRef<HTMLDivElement | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [direction, setDirection] = useState<DirectionType>("up");

    const handleOptionList = useCallback((e:MouseEvent) => {
        const refNode = select.current;
        if (isOpen) {
            setIsOpen(false);
        } else {
            if(!refNode) return;
            if (refNode.contains(e.target as Node)) {
                setIsOpen(true);
                setDirection(() => checkFreeSpace(refNode, OPTIONS.length));
            }
        }
    },[isOpen])

    useEffect(() => {
        document.addEventListener('click', handleOptionList);

        return () => document.removeEventListener('click', handleOptionList);
    }, [isOpen,select]);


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
