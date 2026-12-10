import React, { useEffect, useMemo, useRef, useState } from 'react'
import MapView, { getDirectionUrl } from '../components/MapView'
import ArrivalPanel from '../components/ArrivalPanel'
import LineBadge from '../components/LineBadge'
import stations from '../assets/stations.json'
import { fetchArrivals } from '../api/subway'
import { useFavoritesContext } from '../contexts/FavoritesContext'

const MapPage = () => {
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState(null)
  const [arrivals, setArrivals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [updatedAt, setUpdatedAt] = useState('')
  const requestRef = useRef(0)
  const { toggle, isFavorite } = useFavoritesContext()

  const filtered = useMemo(() => {
    const keyword = q.trim()

    if (!keyword) return stations

    return stations.filter((s) =>
      (s.name + ' ' + s.lines.join(' ')).includes(keyword)
    )
  }, [q])

  const loadArrivals = async (station) => {
    const requestId = ++requestRef.current
    setLoading(true)
    setError('')

    try {
      const list = await fetchArrivals(station.apiName)
      if (requestId !== requestRef.current) return
      setArrivals(list)
      setUpdatedAt(new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    } catch (e) {
      if (requestId !== requestRef.current) return
      setArrivals([])
      setError(e.message || '도착 정보를 불러오지 못했어요')
    } finally {
      if (requestId === requestRef.current) setLoading(false)
    }
  }

  useEffect(() => {
    if (!selected) return
    loadArrivals(selected)
  }, [selected])

  return (
    <div className='grid gap-4 lg:h-[calc(100vh-2rem)] lg:grid-cols-[360px_minmax(0,1fr)]'>
      <section className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
        {selected && (
          <div className='border-b border-slate-100 lg:max-h-[55%]'>
            <ArrivalPanel
              station={selected}
              arrivals={arrivals}
              loading={loading}
              error={error}
              updatedAt={updatedAt}
              onRefresh={() => loadArrivals(selected)}
            />
          </div>
        )}
        <div className='grid h-[45vh] lg:h-auto lg:flex-1'>
          <MapView selectedSpot={selected} spots={filtered} />
        </div>
      </section>
      <aside className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-first'>
        <div className='px-5 pt-4'>
          <h2 className='text-base font-bold'>역 찾기</h2>
          <p className='mt-1 text-xs text-slate-500'>
            전체 {stations.length.toLocaleString()}개 역 중{' '}
            <b className='text-blue-600'>{filtered.length}</b>개 표시
          </p>
        </div>
        <div className='border-b border-slate-100 px-5 py-3'>
          <input
            type='text'
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder='역 이름이나 호선을 검색하세요 (예: 강남, 2호선)'
            className='w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10'
          />
        </div>
        <ul className='max-h-[60vh] flex-1 space-y-2 overflow-auto p-3 lg:max-h-none'>
          {filtered.map((s) => (
            <li
              key={s.id}
              onClick={() => setSelected(s)}
              className={`cursor-pointer rounded-xl border p-3 transition ${
                selected?.id === s.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className='flex items-center justify-between gap-2'>
                <div className='truncate text-sm font-semibold'>{s.name}</div>
                <span
                  role='button'
                  aria-label={isFavorite(s) ? '즐겨찾기 해제' : '즐겨찾기 추가'}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggle(s)
                  }}
                  className={`shrink-0 text-lg leading-none ${
                    isFavorite(s) ? 'text-rose-500' : 'text-slate-300 hover:text-rose-400'
                  }`}
                >
                  {isFavorite(s) ? '❤' : '♡'}
                </span>
              </div>
              <div className='mt-1.5 flex flex-wrap gap-1'>
                {s.lines.map((line) => (
                  <LineBadge key={line} line={line} />
                ))}
              </div>
              <a
                href={getDirectionUrl(s)}
                target='_blank'
                rel='noreferrer'
                onClick={(e) => e.stopPropagation()}
                className='mt-2 inline-block rounded bg-yellow-300 px-2 py-0.5 text-xs font-semibold text-slate-900'
              >
                길찾기
              </a>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className='p-3 text-center text-sm text-slate-400'>검색 결과가 없어요</li>
          )}
        </ul>
      </aside>
    </div>
  )
}

export default MapPage
