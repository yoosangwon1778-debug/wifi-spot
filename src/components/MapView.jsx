import React, { useEffect, useRef, useState } from 'react'
import useKakaoLoader from '../hooks/useKakaoLoader'

const MARKER_LEVEL = 5

export const getDirectionUrl = (spot) =>
    `https://map.kakao.com/link/to/${encodeURIComponent(spot.name + '역')},${spot.lat},${spot.lng}`

const makeInfo = (spot) => `
  <div class="p-2 min-w-[140px]">
    <div class="font-semibold text-sm">${spot.name}역</div>
    <div class="text-xs text-slate-500 mt-1">${spot.lines.join(' · ')}</div>
    <a href="${getDirectionUrl(spot)}" target="_blank" rel="noreferrer" class="mt-2 inline-block rounded bg-yellow-300 px-2 py-0.5 text-xs font-semibold text-slate-900">길찾기</a>
  </div>
`

const MapView = ({ selectedSpot, spots = [] }) => {
    const mapRef = useRef(null)
    const mapInstanceRef = useRef(null)
    const markersRef = useRef([])
    const infoRef = useRef(null)
    const { ready, error } = useKakaoLoader()

    const [zoomLevel, setZoomLevel] = useState(8)

    const showMarkersByLevel = () => {
        const map = mapInstanceRef.current
        if (!map) return

        const visible = map.getLevel() <= MARKER_LEVEL
        markersRef.current.forEach((m) => m.setMap(visible ? map : null))

        if (!visible && infoRef.current) infoRef.current.close()
    }

    useEffect(() => {
        if (!ready || !mapRef.current || mapInstanceRef.current) return

        const { kakao } = window

        mapInstanceRef.current = new kakao.maps.Map(mapRef.current, {
            center: new kakao.maps.LatLng(37.5665, 126.978),
            level: 8
        })

        infoRef.current = new kakao.maps.InfoWindow({
            zIndex: 10,
            removable: true
        })

        kakao.maps.event.addListener(mapInstanceRef.current, 'zoom_changed', () => {
            setZoomLevel(mapInstanceRef.current.getLevel())
            showMarkersByLevel()
        })
    }, [ready])

    useEffect(() => {
        if (!ready || !selectedSpot || !mapInstanceRef.current) return

        const map = mapInstanceRef.current
        map.relayout()
        const { lat, lng } = selectedSpot

        if (!lat || !lng) return


        const position = new window.kakao.maps.LatLng(Number(lat), Number(lng))
        map.setCenter(position)
        map.setLevel(4)
        showMarkersByLevel()

        const marker = markersRef.current.find(
            (m) => m.spot?.id === selectedSpot.id
        )

        if (marker && infoRef.current) {
            infoRef.current.setContent(makeInfo(selectedSpot))
            infoRef.current.open(map, marker)
        }
    }, [ready, selectedSpot])

    useEffect(() => {
        if (!ready || !mapInstanceRef.current) return
        const map = mapInstanceRef.current

        markersRef.current.forEach((m) => m.setMap(null))
        markersRef.current = []

        spots.forEach((spot) => {
            if (!spot.lat || !spot.lng) return

            const position = new window.kakao.maps.LatLng(Number(spot.lat), Number(spot.lng))
            const marker = new window.kakao.maps.Marker({ position })

            marker.spot = spot
            markersRef.current.push(marker)

            window.kakao.maps.event.addListener(marker, 'click', () => {
                if (infoRef.current) {
                    infoRef.current.setContent(makeInfo(spot))
                    infoRef.current.open(map, marker)
                }
            })
        })
        showMarkersByLevel()
    }, [ready, spots])

    return (
        <div className='relative h-full w-full'>
            <div ref={mapRef} className='h-full w-full' />
            {ready && zoomLevel > MARKER_LEVEL && (
                <div className='pointer-events-none absolute left-1/2 top-3 z-10 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1.5 text-xs text-slate-600 shadow'>
                    지도를 확대하거나 목록에서 역을 고르면 마커가 보여요
                </div>
            )}
            {!ready && (
                <div className='absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 p-6 text-center'>
                    <div className='text-sm font-semibold text-slate-700'>
                        {error ? '지도를 불러오지 못했어요' : '지도를 불러오는 중...'}
                    </div>
                    {error && (
                        <p className='max-w-xs text-xs text-slate-500'>{error.message}</p>
                    )}
                </div>
            )}
        </div>
    )
}

export default MapView
