import {Box, Flex, Select, Text} from '@sanity/ui'
import {set, unset, useFormValue, type StringInputProps} from 'sanity'

import {normalizeHex} from './colorContrast'

type PaletteColor = {
  _key: string
  name: string
  value: string
}

function paletteColors(value: unknown): PaletteColor[] {
  if (!Array.isArray(value)) return []

  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return []
    const record = item as Record<string, unknown>
    const key = typeof record._key === 'string' ? record._key : ''
    if (!key) return []
    return [
      {
        _key: key,
        name: typeof record.name === 'string' ? record.name.trim() : '',
        value: typeof record.value === 'string' ? record.value : '',
      },
    ]
  })
}

export function PaletteColorInput(props: StringInputProps) {
  const {elementProps, onChange, value = ''} = props
  const colors = paletteColors(useFormValue(['backgroundColors']))
  const selected = colors.find((color) => color._key === value)
  const swatch = normalizeHex(selected?.value ?? '')
  const missing = Boolean(value) && !selected

  return (
    <Flex align="center" gap={2}>
      <Box
        style={{
          width: 33,
          height: 33,
          flex: '0 0 auto',
          backgroundColor: swatch ?? 'transparent',
          boxShadow: 'inset 0 0 0 1px var(--card-border-color)',
        }}
      />
      <Flex direction="column" gap={2} flex={1}>
        <Select
          {...elementProps}
          value={value}
          onChange={(event) => {
            const next = event.currentTarget.value
            onChange(next ? set(next) : unset())
          }}
        >
          <option value="">Select a color</option>
          {missing ? <option value={value}>Missing color</option> : null}
          {colors.map((color) => (
            <option key={color._key} value={color._key}>
              {color.name || 'Untitled color'}
              {normalizeHex(color.value) ? ` (${normalizeHex(color.value)})` : ''}
            </option>
          ))}
        </Select>
        {colors.length === 0 ? (
          <Text size={1} muted>
            Add background colors above, then choose one here.
          </Text>
        ) : null}
      </Flex>
    </Flex>
  )
}
