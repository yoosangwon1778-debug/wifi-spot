import React from 'react'
import { getLineColor, getShortLine } from '../utils/lines'

const LineBadge = ({ line }) => {
  return (
    <span className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold text-white ${getLineColor(line)}`}>
      {getShortLine(line)}
    </span>
  )
}

export default LineBadge
