
import React, { memo, useMemo } from 'react'
import UserRow from './UserRow.jsx'

function List({ users, highlight }) {
  const rows = useMemo(() => users.map(u => (
    <UserRow key={u.id} user={u} highlight={highlight} />
  )), [users, highlight])

  return (
    <div style={{ marginTop: 12, maxHeight: 320, overflow: 'auto', border: '1px solid #ddd', borderRadius: 6 }}>
      {rows}
    </div>
  )
}

export default memo(List)
