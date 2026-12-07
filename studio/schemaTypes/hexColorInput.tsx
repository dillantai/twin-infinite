import {Flex, TextInput} from '@sanity/ui'
import {set, unset, type StringInputProps} from 'sanity'

import {normalizeHex} from './colorContrast'

export function ColorSwatch({color}: {color?: string}) {
  return (
    <span
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        backgroundColor: color || 'transparent',
      }}
    />
  )
}

export function HexColorInput(props: StringInputProps) {
  const {elementProps, onChange, readOnly, value = ''} = props
  const swatch = normalizeHex(value) ?? '#000000'

  return (
    <Flex align="center" gap={2}>
      <input
        type="color"
        aria-label="Color picker"
        value={swatch}
        disabled={readOnly}
        onChange={(event) => {
          const next = normalizeHex(event.currentTarget.value)
          onChange(next ? set(next) : unset())
        }}
        style={{
          width: 33,
          height: 33,
          padding: 0,
          border: 0,
          background: 'transparent',
          flex: '0 0 auto',
        }}
      />
      <TextInput
        {...elementProps}
        value={value}
        placeholder="#4A341B"
        onChange={(event) => {
          const next = event.currentTarget.value
          onChange(next ? set(next.toUpperCase()) : unset())
        }}
      />
    </Flex>
  )
}
