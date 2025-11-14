"use client"

import { useEffect, useState } from "react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useTheme } from "next-themes"

interface PredictionChartProps {
  data: Array<{ time: string; success: number; risk: number }>
  isKo: boolean
}

export default function PredictionChart({ data, isKo }: PredictionChartProps) {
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
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="w-full max-w-2xl" style={{ height: '400px', minHeight: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="successGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#404040" : "#d4d4d4"} opacity={0.3} />
            <XAxis
              dataKey="time"
              stroke={isDark ? "#737373" : "#525252"}
              fontSize={12}
              tick={{ fill: isDark ? "#a3a3a3" : "#737373" }}
            />
            <YAxis
              stroke={isDark ? "#737373" : "#525252"}
              fontSize={12}
              tick={{ fill: isDark ? "#a3a3a3" : "#737373" }}
              label={{ value: isKo ? "확률 (%)" : "Probability (%)", angle: -90, position: "insideLeft", fill: isDark ? "#a3a3a3" : "#737373" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? "#171717" : "#f5f5f5",
                border: isDark ? "1px solid #404040" : "1px solid #e5e5e5",
                borderRadius: "8px",
                color: isDark ? "#ffffff" : "#171717",
              }}
            />
            <Area
              type="monotone"
              dataKey="success"
              stroke="#22c55e"
              strokeWidth={3}
              fill="url(#successGradient)"
              name={isKo ? "성공 확률" : "Success"}
            />
            <Area
              type="monotone"
              dataKey="risk"
              stroke="#ef4444"
              strokeWidth={3}
              fill="url(#riskGradient)"
              name={isKo ? "리스크" : "Risk"}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

