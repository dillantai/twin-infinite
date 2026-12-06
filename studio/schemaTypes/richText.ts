import {defineArrayMember, defineField} from 'sanity'

export const richTextMembers = [
  defineArrayMember({
    type: 'block',
    styles: [{title: 'Normal', value: 'normal'}],
    lists: [
      {title: 'Bullet', value: 'bullet'},
      {title: 'Numbered', value: 'number'},
    ],
    marks: {
      decorators: [
        {title: 'Strong', value: 'strong'},
        {title: 'Emphasis', value: 'em'},
        {title: 'Underline', value: 'underline'},
      ],
      annotations: [
        {
          name: 'link',
          type: 'object',
          title: 'Link',
          fields: [
            defineField({
              name: 'href',
              type: 'url',
              title: 'URL',
              validation: (rule) =>
                rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
            }),
          ],
        },
      ],
    },
  }),
]

export function richTextBlocks(text: string, key = 'text') {
  return [
    {
      _type: 'block' as const,
      _key: key,
      style: 'normal' as const,
      markDefs: [],
      children: [
        {
          _type: 'span' as const,
          _key: `${key}Span`,
          text,
          marks: [] as string[],
        },
      ],
    },
  ]
}

export function richTextPlain(value: unknown): string {
  if (!Array.isArray(value)) return ''

  return value
    .flatMap((block) => {
      if (!block || typeof block !== 'object' || !('children' in block)) return []
      const children = block.children
      if (!Array.isArray(children)) return []
      return children.map((child) =>
        child && typeof child === 'object' && 'text' in child && typeof child.text === 'string'
          ? child.text
          : '',
      )
    })
    .join('')
    .trim()
}
