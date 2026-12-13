import { TextDecoder, TextEncoder } from 'node:util'
import { configure } from '@testing-library/react'

// jsdom does not provide TextEncoder/TextDecoder (needed e.g. by asn1js/pkijs)
if (typeof global.TextEncoder === 'undefined') {
    global.TextEncoder = TextEncoder
}
if (typeof global.TextDecoder === 'undefined') {
    global.TextDecoder = TextDecoder
}

configure({ testIdAttribute: 'data-test-id' })
