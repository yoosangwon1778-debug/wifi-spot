import React, { useEffect, useRef } from 'react'
import useKakaoLoader from '../hooks/useKakaoLoader'

const makeInfo = (spot) => `
  <div class="p-2 min-w-[140px]">
    <div class="font-semibold text-sm">${spot.name}역</div>
    <div class="text-xs text-slate-500 mt-1">${spot.lines.join(' · ')}</div>
  </div>
`

const MapView = ({ selectedSpot, spots = [] }) => {
    const mapRef = useRef(null)
    const mapInstanceRef = useRef(null)
    const markersRef = useRef([])
    const infoRef = useRef(null)
    const { ready, error } = useKakaoLoader()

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
    }, [ready])

    useEffect(() => {
        if (!ready || !selectedSpot || !mapInstanceRef.current) return

        const map = mapInstanceRef.current
        const { lat, lng } = selectedSpot

        if (!lat || !lng) return


        const position = new window.kakao.maps.LatLng(Number(lat), Number(lng))
        map.setCenter(position)
        map.setLevel(4)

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
            const marker = new window.kakao.maps.Marker({ position, map })

            marker.spot = spot
            markersRef.current.push(marker)

            window.kakao.maps.event.addListener(marker, 'click', () => {
                if (infoRef.current) {
                    infoRef.current.setContent(makeInfo(spot))
                    infoRef.current.open(map, marker)
                }
            })
        })
    }, [ready, spots])

    return (
        <div className='relative h-full w-full'>
            <div ref={mapRef} className='h-full w-full' />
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
