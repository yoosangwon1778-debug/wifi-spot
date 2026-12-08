import React from 'react'
import MapView from '../components/MapView'

const MapPage = () => {
  return (
    <div className='grid gap-4 lg:h-[calc(100vh-2rem)] lg:grid-cols-[360px_minmax(0,1fr)]'>
      <section className='flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-100 px-5 py-3'>
          <h1 className='text-base font-bold'>Map</h1>
          <p className='text-xs text-slate-500'>마커나 목록을 누르면 위치를 보여줘요</p>
        </div>
        <div className='grid h-[45vh] lg:h-auto lg:flex-1'>
          <MapView />
        </div>
      </section>
      <aside className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-first'>
        <div className='px-5 pt-4'>
          <h2 className='text-base font-bold'>Wifi Spot</h2>
          <p className='mt-1 text-xs text-slate-500'>전체 1000건 중 50건 표시</p>
        </div>
        <div className='flex gap-2 border-b border-slate-100 px-5 py-3'>
          <input type="text" placeholder='장소나 이름을 검색하세요' 
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"/>
          <button className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">검색</button>
        </div>
        <ul className="max-h-[60vh] flex-1 space-y-2 overflow-auto p-3 lg:max-h-none">
          {Array.from({ length: 8 }).map((_, idx) => (
            <li key={idx}  className='cursor-pointer rounded-xl border border-slate-200 p-3 transition hover:border-slate-300 hover:bg-slate-50'>
              <div className='min-w-0'>
                <div className='truncate text-sm font-semibold'>
                  Wifi Spot{idx + 1}
                </div>
                <div className='mt-0.5 truncate text-xs text-slate-500'>
                  서울시 어딘가 주소 예시
                </div>

              </div>
              <span>0.{idx}km</span>
            </li>
          ))}

        </ul>
      </aside>
    </div>
  )
}

export default MapPage