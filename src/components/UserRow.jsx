
import React, { memo, useMemo } from 'react'

function highlightText(text, query) {
  if (!query) return text
  const i = text.toLowerCase().indexOf(query.toLowerCase())
  if (i === -1) return text
  const before = text.slice(0, i)
  const match = text.slice(i, i + query.length)
  const after = text.slice(i + query.length)
  return (<span>{before}<mark>{match}</mark>{after}</span>)
}

function Row({ user, highlight }) {
  const content = useMemo(() => highlightText(user.name, highlight), [user.name, highlight])
  return (
    <div style={{ padding: '8px 12px', borderBottom: '1px solid #eee' }}>
      {content}
    </div>
  )
}

export default memo(Row)
