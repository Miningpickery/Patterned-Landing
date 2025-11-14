"use client"

import { useEffect, useState } from "react"
import { RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer } from "recharts"
import { useTheme } from "next-themes"

interface RadarChartProps {
  data: Array<{ axis: string; value: number }>
  isKo: boolean
}

export default function RadarChart({ data, isKo }: RadarChartProps) {
  const [mounted, setMounted] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  // 서버 렌더링 시 기본값은 화이트 모드 (false)
  const isDark = mounted ? theme === "dark" : false

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-neutral-400">Loading chart...</div>
      </div>
    )
  }

  // 데이터 유효성 검사 추가
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-neutral-400">{isKo ? "데이터가 없습니다" : "No data available"}</div>
      </div>
    )
  }

  return (
    <div className="w-full h-full flex items-center justify-center p-8 relative">
      <div className="w-full max-w-xl" style={{ height: '400px', minHeight: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadarChart data={data}>
            <PolarGrid stroke={isDark ? "#404040" : "#d4d4d4"} opacity={0.3} />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fill: isDark ? "#a3a3a3" : "#737373", fontSize: 11 }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: isDark ? "#737373" : "#525252", fontSize: 10 }}
            />
            <Radar
              name={isKo ? "PATTERNED" : "PATTERNED"}
              dataKey="value"
              stroke="#f59e0b"
              fill="#f59e0b"
              fillOpacity={0.6}
              strokeWidth={3}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "#171717" : "#f5f5f5",
                border: isDark ? "1px solid #404040" : "1px solid #e5e5e5",
                borderRadius: "8px",
                color: isDark ? "#ffffff" : "#171717",
              }}
            />
          </RechartsRadarChart>
        </ResponsiveContainer>
        {/* Central label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-500 mb-2" style={{ fontFamily: 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' }}>
              PATTERNED
            </div>
            <div className={`text-sm ${isDark ? "text-neutral-400" : "text-neutral-600"}`} style={{ fontFamily: 'var(--font-noto-sans-kr), "Noto Sans KR", sans-serif' }}>
              {isKo ? "한곳에. 쉽고 명확하고 시각적." : "All in one. Simple. Clear. Visual."}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

