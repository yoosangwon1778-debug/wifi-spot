import React from 'react'
import { Link } from 'react-router-dom'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import LineBadge from '../components/LineBadge'

const FavoritesPage = () => {
  const { favorites, remove } = useFavoritesContext()

  return (
    <div className='mx-auto max-w-3xl'>
      <h1 className='text-xl font-bold'>Favorites</h1>
      <p className='mt-1 text-sm text-slate-500'>즐겨찾기한 역 {favorites.length}개</p>

      <ul className='mt-4 space-y-2'>
        {favorites.map((f) => (
          <li key={f.id} className='rounded-xl border border-slate-200 bg-white p-4'>
            <div className='text-sm font-semibold'>{f.name}</div>
            <div className='mt-1.5 flex flex-wrap gap-1'>
              {f.lines.map((line) => (
                <LineBadge key={line} line={line} />
              ))}
            </div>
            <div className='mt-3 flex gap-2'>
              <Link className='rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white'>
                지도에서 보기
              </Link>
              <button
                onClick={() => remove(f)}
                className='rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-50'
              >
                즐겨찾기 제거
              </button>
            </div>
          </li>
        ))}
        {favorites.length === 0 && (
          <li className='p-6 text-center text-sm text-slate-400'>아직 즐겨찾기한 역이 없습니다.</li>
        )}
      </ul>
    </div>
  )
}

export default FavoritesPage