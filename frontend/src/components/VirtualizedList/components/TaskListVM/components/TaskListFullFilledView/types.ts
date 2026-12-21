export type ControlsType = {
    toTopButton: boolean,
    toBackButton: boolean
}

export type controlsHandlerType = (arg: Partial<ControlsType>) => void;
