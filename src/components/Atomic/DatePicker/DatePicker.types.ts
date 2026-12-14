import React from 'react'
import { DatePickerProps } from 'react-datepicker'

// DatePickerProps is a union (single / range / multiple selection). The wrapper keeps one selected date
// and calls a single-date `onChange`, so accept only the single selection member.
type SingleDatePickerProps = Extract<DatePickerProps, { selectsRange?: false; selectsMultiple?: false }>

export type Props = {
    bottomButtons?: boolean
    className?: string
    compactFormComponentsView?: boolean
    dataTestId?: string
    defaultValue?: Date | null
    id?: string
    i18n?: {
        clear: string
        confirm: string
    }
    locale?: string
    onChange?: (date: Date | null, event?: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>) => void
    value?: Date | null
} & Omit<SingleDatePickerProps, 'onChange'>

export const defaultProps: Partial<Props> = {
    locale: 'en-GB',
}
