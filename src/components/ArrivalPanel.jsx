import React from 'react'
import LineBadge from './LineBadge'
import { getLineName } from '../utils/lines'

const groupArrivals = (arrivals) => {
  const groups = {}

  arrivals.forEach((a) => {
    const line = getLineName(a.subwayId)
    const key = `${line}|${a.updnLine}`
    if (!groups[key]) {
      groups[key] = { line, direction: a.updnLine, trains: [] }
    }
    groups[key].trains.push(a)
  })

  return Object.values(groups).map((g) => ({
    ...g,
    trains: g.trains.toSorted((a, b) => a.ordkey.localeCompare(b.ordkey)).slice(0, 2),
  }))
}

const ArrivalPanel = ({ station, arrivals, loading, error, updatedAt, onRefresh }) => {
  if (!station) {
    return (
      <div className='flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-slate-400'>
        <span className='text-4xl'>🚇</span>
        <p className='text-sm'>목록에서 역을 고르면 실시간 도착 정보를 보여줘요</p>
      </div>
    )
  }

  const groups = groupArrivals(arrivals)

  return (
    <div className='flex h-full flex-col'>
      <div className='flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3'>
        <div className='min-w-0'>
          <h2 className='truncate text-lg font-bold'>{station.name}</h2>
          <div className='mt-1 flex flex-wrap gap-1'>
            {station.lines.map((line) => (
              <LineBadge key={line} line={line} />
            ))}
          </div>
        </div>
        <div className='flex shrink-0 flex-col items-end gap-1'>
          <button
            onClick={onRefresh}
            disabled={loading}
            className='rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700 disabled:opacity-40'
          >
            {loading ? '불러오는 중...' : '↻ 새로고침'}
          </button>
          {updatedAt && <span className='text-[11px] text-slate-400'>{updatedAt} 기준</span>}
        </div>
      </div>

      <div className='flex-1 overflow-auto p-4'>
        {error && (
          <p className='rounded-xl bg-red-50 p-3 text-sm text-red-600'>{error}</p>
        )}

        {!error && !loading && groups.length === 0 && (
          <p className='p-3 text-center text-sm text-slate-400'>지금은 도착 예정 열차 정보가 없어요</p>
        )}

        <div className='grid gap-3 sm:grid-cols-2'>
          {groups.map((g) => (
            <div key={`${g.line}|${g.direction}`} className='rounded-xl border border-slate-200 p-3'>
              <div className='mb-2 flex items-center gap-2'>
                <LineBadge line={g.line} />
                <span className='text-sm font-semibold'>{g.line}</span>
                <span className='ml-auto rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600'>{g.direction}</span>
              </div>
              <ul className='space-y-2'>
                {g.trains.map((t) => (
                  <li key={t.btrainNo + t.ordkey} className='flex items-center justify-between gap-2'>
                    <div className='min-w-0'>
                      <p className='truncate text-xs text-slate-500'>{t.trainLineNm}</p>
                      <p className='text-sm font-bold text-blue-600'>{t.arvlMsg2}</p>
                    </div>
                    <div className='flex shrink-0 gap-1'>
                      {t.btrainSttus === '급행' && (
                        <span className='rounded-md bg-red-50 px-1.5 py-0.5 text-[11px] font-semibold text-red-600'>급행</span>
                      )}
                      {t.lstcarAt === '1' && (
                        <span className='rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold text-amber-700'>막차</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ArrivalPanel
