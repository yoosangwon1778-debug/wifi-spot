import React from 'react'

const AboutPage = () => {
  return (
   <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-xl font-bold">About</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Subway는 수도권 지하철역 위치와 실시간 도착 정보를 지도에서 확인할 수 있는 서비스입니다.
      </p>
      <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
        <li className="rounded-xl bg-slate-50 p-4"><b className="block text-blue-600">검색</b>역 이름·호선으로 찾기</li>
        <li className="rounded-xl bg-slate-50 p-4"><b className="block text-blue-600">실시간 도착</b>역을 고르면 열차 도착 정보 확인</li>
        <li className="rounded-xl bg-slate-50 p-4"><b className="block text-blue-600">즐겨찾기</b>자주 가는 역 저장</li>
        <li className="rounded-xl bg-slate-50 p-4"><b className="block text-blue-600">길찾기</b>카카오맵으로 역까지 길 안내</li>
      </ul>
    </div>
  )
}

export default AboutPage