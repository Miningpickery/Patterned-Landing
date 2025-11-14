"use client"

import { useMemo, useState, useEffect, Suspense } from "react"
import { motion } from "framer-motion"
import dynamic from "next/dynamic"
import { useTheme } from "next-themes"

// 차트 컴포넌트만 동적 로드
const PredictionChart = dynamic(() => import("@/components/charts/prediction-chart"), { 
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center"><div className="text-neutral-400">Loading chart...</div></div>
})
const RadarChart = dynamic(() => import("@/components/charts/radar-chart"), { 
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center"><div className="text-neutral-400">Loading chart...</div></div>
})

interface BridgeVisualizationProps {
  bridgeIndex: number
  lang: "ko" | "en"
}

// Heatmap Matrix Component for Bridge 2
function HeatmapMatrix({
  heatmapData,
  colLabels,
  rowLabels,
  getHeatColor,
  isKo,
}: {
  heatmapData: { row: string; cols: number[] }[]
  colLabels: string[]
  rowLabels: string[]
  getHeatColor: (value: number) => string
  isKo: boolean
  gradientPrefix: string
}) {
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null)
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  // 서버 렌더링 시 기본값은 화이트 모드 (false)
  const isDark = mounted ? theme === "dark" : false

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="w-full max-w-xl">
        <svg viewBox="0 0 500 500" className="w-full">
          <defs>
            <linearGradient id="heatGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Column labels */}
          {colLabels.map((label, i) => (
            <text
              key={`col-${i}`}
              x={150 + i * 80}
              y={50}
              fontSize="11"
              fill={isDark ? "#a3a3a3" : "#737373"}
              textAnchor="middle"
              fontWeight="600"
            >
              {label}
            </text>
          ))}

          {/* Row labels */}
          {rowLabels.map((label, i) => (
            <text
              key={`row-${i}`}
              x={80}
              y={120 + i * 80}
              fontSize="11"
              fill={isDark ? "#a3a3a3" : "#737373"}
              textAnchor="end"
              fontWeight="600"
            >
              {label}
            </text>
          ))}

          {/* Heatmap cells */}
          {heatmapData.map((row, rowIdx) =>
            row.cols.map((value, colIdx) => {
              const x = 120 + colIdx * 80
              const y = 100 + rowIdx * 80
              const color = getHeatColor(value)
              const isHovered = hoveredCell?.row === rowIdx && hoveredCell?.col === colIdx

              return (
                <g key={`cell-${rowIdx}-${colIdx}`}>
                  <motion.rect
                    x={x}
                    y={y}
                    width={60}
                    height={60}
                    fill={color}
                    opacity={isHovered ? 1 : 0.7}
                    rx="8"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: (rowIdx * 4 + colIdx) * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                    onMouseEnter={() => setHoveredCell({ row: rowIdx, col: colIdx })}
                    onMouseLeave={() => setHoveredCell(null)}
                    style={{ cursor: "pointer" }}
                  />
                  <text
                    x={x + 30}
                    y={y + 38}
                    fontSize="14"
                    fill="#ffffff"
                    textAnchor="middle"
                    fontWeight="700"
                    pointerEvents="none"
                  >
                    {value}%
                  </text>
                  {isHovered && (
                    <motion.text
                      x={x + 30}
                      y={y - 10}
                      fontSize="10"
                      fill={color}
                      textAnchor="middle"
                      fontWeight="600"
                      initial={{ opacity: 0, y: y + 5 }}
                      animate={{ opacity: 1, y: y - 10 }}
                    >
                      {value >= 80 ? (isKo ? "조화" : "Harmony") : value >= 60 ? (isKo ? "자극" : "Stimulus") : (isKo ? "긴장" : "Tension")}
                    </motion.text>
                  )}
                </g>
              )
            })
          )}

          {/* Legend */}
          <g transform="translate(120, 450)">
            <rect x="0" y="0" width="20" height="20" fill="#ef4444" opacity="0.7" rx="4" />
            <text x="30" y="15" fontSize="11" fill={isDark ? "#a3a3a3" : "#737373"}>{isKo ? "긴장" : "Tension"}</text>
            <rect x="100" y="0" width="20" height="20" fill="#f59e0b" opacity="0.7" rx="4" />
            <text x="130" y="15" fontSize="11" fill={isDark ? "#a3a3a3" : "#737373"}>{isKo ? "자극" : "Stimulus"}</text>
            <rect x="200" y="0" width="20" height="20" fill="#22c55e" opacity="0.7" rx="4" />
            <text x="230" y="15" fontSize="11" fill={isDark ? "#a3a3a3" : "#737373"}>{isKo ? "조화" : "Harmony"}</text>
          </g>
        </svg>
      </div>
    </div>
  )
}

export function BridgeVisualization({ bridgeIndex, lang }: BridgeVisualizationProps) {
  const isKo = lang === "ko"
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  // 서버 렌더링 시 기본값은 화이트 모드 (false)
  const isDark = mounted ? theme === "dark" : false

  // SVG gradient ID에 bridgeIndex 추가하여 중복 방지 (useMemo 외부로 이동)
  const gradientPrefix = useMemo(() => `bridge-${bridgeIndex}`, [bridgeIndex])
  
  const visualizations = useMemo(() => {
    switch (bridgeIndex) {
      case 0: // Bridge 1: 자기 이해 - Drive→Lens→Logic→Action 플로우
        const flowData = [
          { name: isKo ? "Drive" : "Drive", value: 100, color: "#f59e0b", description: isKo ? "당신을 움직이는 엔진" : "What moves you" },
          { name: isKo ? "Lens" : "Lens", value: 85, color: "#22c55e", description: isKo ? "세상을 보는 렌즈" : "How you see the world" },
          { name: isKo ? "Logic" : "Logic", value: 75, color: "#3b82f6", description: isKo ? "결정의 기준" : "Your decision OS" },
          { name: isKo ? "Action" : "Action", value: 90, color: "#8b5cf6", description: isKo ? "행동의 방식" : "How you act" },
        ]

        return (
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="w-full max-w-2xl">
              <svg viewBox="0 0 800 300" className="w-full">
                <defs>
                  <linearGradient id={`${gradientPrefix}-flowGradient1`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id={`${gradientPrefix}-flowGradient2`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id={`${gradientPrefix}-flowGradient3`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id={`${gradientPrefix}-glow`}>
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Flow connections with varying widths */}
                <motion.path
                  d="M 100 150 L 250 150"
                  stroke={`url(#${gradientPrefix}-flowGradient1)`}
                  strokeWidth={hoveredNode === "drive" ? 8 : 6}
                  fill="none"
                  markerEnd={`url(#${gradientPrefix}-arrowhead1)`}
                  filter={`url(#${gradientPrefix}-glow)`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
                <motion.path
                  d="M 250 150 L 400 150"
                  stroke={`url(#${gradientPrefix}-flowGradient2)`}
                  strokeWidth={hoveredNode === "lens" ? 8 : 6}
                  fill="none"
                  markerEnd={`url(#${gradientPrefix}-arrowhead2)`}
                  filter={`url(#${gradientPrefix}-glow)`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                <motion.path
                  d="M 400 150 L 550 150"
                  stroke={`url(#${gradientPrefix}-flowGradient3)`}
                  strokeWidth={hoveredNode === "logic" ? 8 : 6}
                  fill="none"
                  markerEnd={`url(#${gradientPrefix}-arrowhead3)`}
                  filter={`url(#${gradientPrefix}-glow)`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                />

                <defs>
                  <marker id={`${gradientPrefix}-arrowhead1`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#22c55e" />
                  </marker>
                  <marker id={`${gradientPrefix}-arrowhead2`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
                  </marker>
                  <marker id={`${gradientPrefix}-arrowhead3`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#8b5cf6" />
                  </marker>
                </defs>

                {/* Nodes with animations */}
                {flowData.map((node, i) => {
                  const x = 100 + i * 150
                  const isHovered = hoveredNode === node.name.toLowerCase()
                  return (
                    <g key={i}>
                      <motion.circle
                        cx={x}
                        cy={150}
                        r={isHovered ? 40 : 35}
                        fill={node.color}
                        opacity={isHovered ? 1 : 0.9}
                        filter={`url(#${gradientPrefix}-glow)`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.2 }}
                        whileHover={{ scale: 1.15 }}
                        onMouseEnter={() => setHoveredNode(node.name.toLowerCase())}
                        onMouseLeave={() => setHoveredNode(null)}
                        style={{ cursor: "pointer" }}
                      />
                      <text
                        x={x}
                        y={150}
                        fontSize="14"
                        fill="#ffffff"
                        textAnchor="middle"
                        fontWeight="700"
                        pointerEvents="none"
                      >
                        {node.name}
                      </text>
                      {/* Value indicator */}
                        <motion.rect
                          x={x - 30}
                          y={200}
                          width={60}
                          height={8}
                          fill={node.color}
                          rx="4"
                          initial={{ scaleX: 0, opacity: 0.3 }}
                          animate={{ scaleX: 1, opacity: 0.3 }}
                          transition={{ duration: 0.8, delay: i * 0.2 + 0.3 }}
                        />
                      <motion.rect
                        x={x - 30}
                        y={200}
                        width={(node.value / 100) * 60}
                        height={8}
                        fill={node.color}
                        rx="4"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: i * 0.2 + 0.3 }}
                      />
                      {/* Label */}
                      <text
                        x={x}
                        y={230}
                        fontSize="11"
                        fill={isDark ? "#a3a3a3" : "#737373"}
                        textAnchor="middle"
                        fontWeight="500"
                      >
                        {node.description}
                      </text>
                      {/* Tooltip */}
                      {isHovered && (
                        <motion.rect
                          x={x - 60}
                          y={80}
                          width={120}
                          height={40}
                          fill={isDark ? "#171717" : "#f5f5f5"}
                          rx="8"
                          stroke={isDark ? "#404040" : "#e5e5e5"}
                          strokeWidth="1"
                          initial={{ opacity: 0, y: 60 }}
                          animate={{ opacity: 0.95, y: 80 }}
                        />
                      )}
                      {isHovered && (
                        <motion.text
                          x={x}
                          y={105}
                          fontSize="12"
                          fill={isDark ? "#ffffff" : "#171717"}
                          textAnchor="middle"
                          fontWeight="600"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          {node.value}% {isKo ? "영향도" : "Impact"}
                        </motion.text>
                      )}
                    </g>
                  )
                })}
              </svg>
            </div>
          </div>
        )

      case 1: // Bridge 2: 타인 분석 - 히트맵 매트릭스
        const heatmapData = [
          { row: isKo ? "Drive" : "Drive", cols: [85, 45, 70, 60] },
          { row: isKo ? "Lens" : "Lens", cols: [50, 90, 40, 75] },
          { row: isKo ? "Logic" : "Logic", cols: [65, 55, 85, 50] },
          { row: isKo ? "Action" : "Action", cols: [70, 60, 55, 80] },
        ]
        const colLabels = [isKo ? "나의 Drive" : "My Drive", isKo ? "나의 Lens" : "My Lens", isKo ? "나의 Logic" : "My Logic", isKo ? "나의 Action" : "My Action"]
        const rowLabels = [isKo ? "상대 Drive" : "Their Drive", isKo ? "상대 Lens" : "Their Lens", isKo ? "상대 Logic" : "Their Logic", isKo ? "상대 Action" : "Their Action"]

        const getHeatColor = (value: number) => {
          if (value >= 80) return "#22c55e" // 조화
          if (value >= 60) return "#f59e0b" // 자극
          return "#ef4444" // 긴장
        }

        return (
          <HeatmapMatrix
            heatmapData={heatmapData}
            colLabels={colLabels}
            rowLabels={rowLabels}
            getHeatColor={getHeatColor}
            isKo={isKo}
            gradientPrefix={gradientPrefix}
          />
        )

      case 2: // Bridge 3: 시간 흐름 - Gantt 스타일 타임라인
        const timelineData = [
          { phase: isKo ? "조정기" : "Adjustment", start: 0, duration: 30, color: "#ef4444" },
          { phase: isKo ? "안정기" : "Stability", start: 30, duration: 40, color: "#f59e0b" },
          { phase: isKo ? "확장기" : "Expansion", start: 70, duration: 30, color: "#22c55e" },
        ]
        const currentPosition = 45 // 현재 위치 (예시)

        return (
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="w-full max-w-3xl">
              <svg viewBox="0 0 800 300" className="w-full">
                <defs>
                  <linearGradient id={`${gradientPrefix}-timelineBg`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={isDark ? "#171717" : "#f5f5f5"} stopOpacity="0.5" />
                    <stop offset="100%" stopColor={isDark ? "#171717" : "#f5f5f5"} stopOpacity="0.8" />
                  </linearGradient>
                  <filter id={`${gradientPrefix}-phaseGlow`}>
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Timeline track */}
                <rect x="50" y="140" width="700" height="20" fill={`url(#${gradientPrefix}-timelineBg)`} rx="10" />

                {/* Phase bars */}
                {timelineData.map((phase, i) => {
                  const x = 50 + (phase.start / 100) * 700
                  const width = (phase.duration / 100) * 700
                  return (
                    <motion.g key={i}>
                      <motion.rect
                        x={x}
                        y={120}
                        width={width}
                        height="60"
                        fill={phase.color}
                        rx="8"
                        filter={`url(#${gradientPrefix}-phaseGlow)`}
                        initial={{ scaleY: 0, opacity: 0.6 }}
                        animate={{ scaleY: 1, opacity: 0.6 }}
                        transition={{ duration: 0.6, delay: i * 0.2 }}
                        whileHover={{ opacity: 0.9, scaleY: 1.05 }}
                        style={{ cursor: "pointer" }}
                      />
                      <text
                        x={x + width / 2}
                        y={110}
                        fontSize="12"
                        fill={phase.color}
                        textAnchor="middle"
                        fontWeight="600"
                      >
                        {phase.phase}
                      </text>
                      <text
                        x={x + width / 2}
                        y={200}
                        fontSize="10"
                        fill={isDark ? "#a3a3a3" : "#737373"}
                        textAnchor="middle"
                      >
                        {phase.start}% - {phase.start + phase.duration}%
                      </text>
                    </motion.g>
                  )
                })}

                {/* Current position indicator */}
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  <line
                    x1={50 + (currentPosition / 100) * 700}
                    y1={80}
                    x2={50 + (currentPosition / 100) * 700}
                    y2={180}
                    stroke="#f59e0b"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                  />
                  <motion.circle
                    cx={50 + (currentPosition / 100) * 700}
                    cy={150}
                    r="12"
                    fill="#f59e0b"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    filter={`url(#${gradientPrefix}-phaseGlow)`}
                  />
                  <text
                    x={50 + (currentPosition / 100) * 700}
                    y={70}
                    fontSize="12"
                    fill="#f59e0b"
                    textAnchor="middle"
                    fontWeight="700"
                  >
                    {isKo ? "지금" : "Now"}
                  </text>
                </motion.g>

                {/* Time markers */}
                {[0, 25, 50, 75, 100].map((mark) => (
                  <g key={mark}>
                    <line
                      x1={50 + (mark / 100) * 700}
                      y1={135}
                      x2={50 + (mark / 100) * 700}
                      y2={145}
                      stroke={isDark ? "#525252" : "#d4d4d4"}
                      strokeWidth="2"
                    />
                    <text
                      x={50 + (mark / 100) * 700}
                      y={130}
                      fontSize="10"
                      fill={isDark ? "#737373" : "#525252"}
                      textAnchor="middle"
                    >
                      {mark}%
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        )

      case 3: // Bridge 4: 주변 관계 - Force-directed 네트워크 그래프
        const networkNodes = [
          { id: "me", label: isKo ? "나" : "Me", x: 200, y: 200, size: 40, color: "#f59e0b" },
          { id: "time", label: isKo ? "시간" : "Time", x: 200, y: 100, size: 30, color: "#3b82f6", strength: 0.8 },
          { id: "others", label: isKo ? "타인" : "Others", x: 350, y: 200, size: 30, color: "#22c55e", strength: 0.7 },
          { id: "env", label: isKo ? "환경" : "Environment", x: 200, y: 300, size: 30, color: "#8b5cf6", strength: 0.6 },
          { id: "relations", label: isKo ? "관계" : "Relations", x: 50, y: 200, size: 30, color: "#ef4444", strength: 0.9 },
        ]
        const networkLinks = [
          { source: "me", target: "time", strength: 0.8 },
          { source: "me", target: "others", strength: 0.7 },
          { source: "me", target: "env", strength: 0.6 },
          { source: "me", target: "relations", strength: 0.9 },
        ]

        return (
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="w-full max-w-xl">
              <svg viewBox="0 0 400 400" className="w-full">
                <defs>
                  <linearGradient id={`${gradientPrefix}-linkGradient`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
                  </linearGradient>
                  <filter id={`${gradientPrefix}-nodeGlow`}>
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Links */}
                {networkLinks.map((link, i) => {
                  const sourceNode = networkNodes.find(n => n.id === link.source)!
                  const targetNode = networkNodes.find(n => n.id === link.target)!
                  return (
                    <motion.line
                      key={i}
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke={`url(#${gradientPrefix}-linkGradient)`}
                      strokeWidth={link.strength * 4}
                      opacity={0.5}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.2 }}
                    />
                  )
                })}

                {/* Nodes */}
                {networkNodes.map((node, i) => {
                  const nodeSize = Number(node.size) || 30
                  const baseRadius = nodeSize
                  const pulseRadius1 = baseRadius + 5
                  const pulseRadius2 = baseRadius + 15
                  
                  return (
                    <motion.g key={node.id}>
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r={baseRadius}
                        fill={node.color}
                        filter={`url(#${gradientPrefix}-nodeGlow)`}
                        initial={{ scale: 0, opacity: 0.9 }}
                        animate={{ scale: 1, opacity: 0.9 }}
                        transition={{ duration: 0.5, delay: i * 0.15 + 0.5 }}
                        whileHover={{ scale: 1.2 }}
                        style={{ cursor: "pointer" }}
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        fontSize="13"
                        fill="#ffffff"
                        textAnchor="middle"
                        fontWeight="700"
                        pointerEvents="none"
                      >
                        {node.label}
                      </text>
                      {/* Energy flow indicator */}
                      {node.id !== "me" && node.size && (
                        <motion.circle
                          cx={node.x}
                          cy={node.y}
                          r={pulseRadius1}
                          fill="none"
                          stroke={node.color}
                          strokeWidth="2"
                          initial={{ opacity: 0.3 }}
                          animate={{ 
                            r: [pulseRadius1, pulseRadius2, pulseRadius1], 
                            opacity: [0.3, 0, 0.3] 
                          }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        />
                      )}
                    </motion.g>
                  )
                })}
              </svg>
            </div>
          </div>
        )

      case 4: // Bridge 5: 미래 예측 - Recharts Area/Line 차트
        const predictionData = [
          { time: isKo ? "오늘" : "Today", success: 65, risk: 35 },
          { time: isKo ? "내일" : "Tomorrow", success: 75, risk: 25 },
          { time: isKo ? "다음주" : "Next Week", success: 45, risk: 55 },
          { time: isKo ? "다음달" : "Next Month", success: 85, risk: 15 },
          { time: isKo ? "3개월" : "3 Months", success: 70, risk: 30 },
        ]

        return (
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="text-neutral-400">Loading...</div></div>}>
            <PredictionChart data={predictionData} isKo={isKo} />
          </Suspense>
        )

      case 5: // Bridge 6: 신뢰성 - 트리맵/계층 다이어그램
        return (
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="w-full max-w-2xl">
              <svg viewBox="0 0 600 400" className="w-full">
                <defs>
                  <linearGradient id={`${gradientPrefix}-methodGradient1`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.6" />
                  </linearGradient>
                  <linearGradient id={`${gradientPrefix}-methodGradient2`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.6" />
                  </linearGradient>
                  <linearGradient id={`${gradientPrefix}-methodGradient3`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0.6" />
                  </linearGradient>
                  <filter id={`${gradientPrefix}-methodGlow`}>
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <marker id={`${gradientPrefix}-arrowDown1`} markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                    <polygon points="5 0, 10 5, 5 10" fill="#f59e0b" />
                  </marker>
                  <marker id={`${gradientPrefix}-arrowDown2`} markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                    <polygon points="5 0, 10 5, 5 10" fill="#3b82f6" />
                  </marker>
                </defs>

                {/* Top: Eastern Philosophy */}
                <motion.rect
                  x="150"
                  y="40"
                  width="300"
                  height="80"
                  fill={`url(#${gradientPrefix}-methodGradient1)`}
                  rx="12"
                  filter={`url(#${gradientPrefix}-methodGlow)`}
                  initial={{ y: -100, opacity: 0 }}
                  animate={{ y: 40, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <text
                  x="300"
                  y="85"
                  fontSize="18"
                  fill="#ffffff"
                  textAnchor="middle"
                  fontWeight="700"
                >
                  {isKo ? "동양의 지혜" : "Eastern Wisdom"}
                </text>
                <text
                  x="300"
                  y="105"
                  fontSize="12"
                  fill="#ffffff"
                  textAnchor="middle"
                  opacity="0.9"
                >
                  {isKo ? "수천 년의 패턴 언어" : "Millennia of Pattern Language"}
                </text>

                {/* Arrow down */}
                <motion.path
                  d="M 300 120 L 300 160"
                  stroke="#f59e0b"
                  strokeWidth="4"
                  fill="none"
                  markerEnd={`url(#${gradientPrefix}-arrowDown1)`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                />

                {/* Middle: Data Reimplementation */}
                <motion.rect
                  x="150"
                  y="160"
                  width="300"
                  height="80"
                  fill={`url(#${gradientPrefix}-methodGradient2)`}
                  rx="12"
                  filter={`url(#${gradientPrefix}-methodGlow)`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 1 }}
                />
                <text
                  x="300"
                  y="205"
                  fontSize="18"
                  fill="#ffffff"
                  textAnchor="middle"
                  fontWeight="700"
                >
                  {isKo ? "데이터 재구현" : "Data Rebuild"}
                </text>
                <text
                  x="300"
                  y="225"
                  fontSize="12"
                  fill="#ffffff"
                  textAnchor="middle"
                  opacity="0.9"
                >
                  {isKo ? "구조적 재해석 · 설명 가능한 알고리즘" : "Structural Reinterpretation · Explainable Algorithm"}
                </text>

                {/* Arrow down */}
                <motion.path
                  d="M 300 240 L 300 280"
                  stroke="#3b82f6"
                  strokeWidth="4"
                  fill="none"
                  markerEnd={`url(#${gradientPrefix}-arrowDown2)`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                />

                {/* Bottom: Scientific Algorithm */}
                <motion.rect
                  x="150"
                  y="280"
                  width="300"
                  height="80"
                  fill={`url(#${gradientPrefix}-methodGradient3)`}
                  rx="12"
                  filter={`url(#${gradientPrefix}-methodGlow)`}
                  initial={{ y: 500, opacity: 0 }}
                  animate={{ y: 280, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2 }}
                />
                <text
                  x="300"
                  y="325"
                  fontSize="18"
                  fill="#ffffff"
                  textAnchor="middle"
                  fontWeight="700"
                >
                  {isKo ? "과학적 알고리즘" : "Scientific Algorithm"}
                </text>
                <text
                  x="300"
                  y="345"
                  fontSize="12"
                  fill="#ffffff"
                  textAnchor="middle"
                  opacity="0.9"
                >
                  {isKo ? "감성과 논리의 통합" : "Integration of Emotion and Logic"}
                </text>

                {/* Side annotations */}
                <motion.text
                  x="80"
                  y="80"
                  fontSize="11"
                  fill={isDark ? "#737373" : "#525252"}
                  textAnchor="middle"
                  transform="rotate(-90 80 80)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  {isKo ? "근원" : "Origin"}
                </motion.text>
                <motion.text
                  x="520"
                  y="200"
                  fontSize="11"
                  fill={isDark ? "#737373" : "#525252"}
                  textAnchor="middle"
                  transform="rotate(90 520 200)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  {isKo ? "현대화" : "Modernization"}
                </motion.text>
                <motion.text
                  x="80"
                  y="320"
                  fontSize="11"
                  fill={isDark ? "#737373" : "#525252"}
                  textAnchor="middle"
                  transform="rotate(-90 80 320)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.2 }}
                >
                  {isKo ? "결과" : "Result"}
                </motion.text>
              </svg>
            </div>
          </div>
        )

      case 6: // Bridge 7: 통합 활용 - 레이더 차트
        const radarData = [
          { axis: isKo ? "인간분석" : "Human Analysis", value: 95 },
          { axis: isKo ? "미래예측" : "Future Prediction", value: 90 },
          { axis: isKo ? "결정조언" : "Guidance", value: 85 },
          { axis: isKo ? "동양지혜" : "Eastern Wisdom", value: 100 },
          { axis: isKo ? "통합성" : "Integration", value: 95 },
          { axis: isKo ? "시각화" : "Visualization", value: 90 },
        ]

        return (
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="text-neutral-400">Loading...</div></div>}>
            <RadarChart data={radarData} isKo={isKo} />
          </Suspense>
        )

      default:
        return null
    }
  }, [bridgeIndex, isKo, hoveredNode, isDark, mounted, gradientPrefix])

  if (!mounted) {
    return (
      <div id={`bridge-viz-${bridgeIndex}`} className="w-full h-full relative">
        <div className="w-full h-full flex items-center justify-center text-neutral-400">Loading visualization...</div>
      </div>
    )
  }

  return (
    <div id={`bridge-viz-${bridgeIndex}`} className="w-full h-full relative">
      {visualizations || <div className="w-full h-full flex items-center justify-center text-neutral-400">Loading visualization...</div>}
    </div>
  )
}
