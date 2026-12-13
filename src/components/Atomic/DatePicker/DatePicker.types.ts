import React from 'react'
import { DatePickerProps } from 'react-datepicker'

// DatePickerProps is a union (single / range / multiple selection), omit `onChange` from each member
type DistributiveOmit<T, K extends PropertyKey> = T extends any ? Omit<T, K> : never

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
} & DistributiveOmit<DatePickerProps, 'onChange'>

export const defaultProps: Partial<Props> = {
    locale: 'en-GB',
}
