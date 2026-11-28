import { useEffect, useMemo, useRef, useState } from "react"
import type { PointerEvent as ReactPointerEvent } from "react"
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion"
import { cn } from "@/lib/utils"

type NodeId = "client" | "gateway" | "workers" | "llm" | "data"

type DiagramNode = {
  id: NodeId
  label: string
  detail: string
  x: number
  y: number
  width: number
  height: number
}

type DiagramEdge = {
  id: string
  from: NodeId
  to: NodeId
  kind?: "data" | "metrics"
  path: string
}

const DEFAULT_CAPTION = "Engineered Clarity — composite stack"
const VIEW_WIDTH = 420
const VIEW_HEIGHT = 300
const ORBIT_CX = 210
const ORBIT_CY = 150

/** Idle tour: Client → Gateway → Workers → Data → p95 → Gateway → LLM → Data → back */
const SIGNAL_PATH =
  "M116 138 H156 L252 128 C276 128 276 66 300 66 L346 86 C346 170 244 210 244 230 L204 230 V158 L252 138 H300 L300 164 C268 164 244 200 244 230 C180 260 100 210 116 138"

const NODES: DiagramNode[] = [
  {
    id: "client",
    label: "Client",
    detail: "Client — product surface & UX",
    x: 28,
    y: 118,
    width: 88,
    height: 40,
  },
  {
    id: "gateway",
    label: "Gateway",
    detail: "Gateway — request routing & auth",
    x: 156,
    y: 118,
    width: 96,
    height: 40,
  },
  {
    id: "workers",
    label: "Workers",
    detail: "Workers — async jobs & queues",
    x: 300,
    y: 46,
    width: 92,
    height: 40,
  },
  {
    id: "llm",
    label: "LLM Edge",
    detail: "LLM Edge — retrieval + generation",
    x: 300,
    y: 134,
    width: 92,
    height: 40,
  },
  {
    id: "data",
    label: "Data",
    detail: "Data — persistence & indexes",
    x: 164,
    y: 230,
    width: 80,
    height: 40,
  },
]

const EDGES: DiagramEdge[] = [
  {
    id: "client-gateway",
    from: "client",
    to: "gateway",
    path: "M116 138 H156",
  },
  {
    id: "gateway-workers",
    from: "gateway",
    to: "workers",
    path: "M252 128 C276 128 276 66 300 66",
  },
  {
    id: "gateway-llm",
    from: "gateway",
    to: "llm",
    path: "M252 138 H300",
  },
  {
    id: "workers-data",
    from: "workers",
    to: "data",
    path: "M346 86 C346 170 244 210 244 230",
  },
  {
    id: "llm-data",
    from: "llm",
    to: "data",
    path: "M300 164 C268 164 244 200 244 230",
  },
  {
    id: "data-gateway",
    from: "data",
    to: "gateway",
    kind: "metrics",
    path: "M204 230 V158",
  },
]

const NODE_BY_ID = Object.fromEntries(NODES.map((node) => [node.id, node])) as Record<
  NodeId,
  DiagramNode
>

function edgesForNode(nodeId: NodeId) {
  return EDGES.filter((edge) => edge.from === nodeId || edge.to === nodeId)
}

function hitTestNode(svgX: number, svgY: number): NodeId | null {
  const padding = 8
  for (const node of NODES) {
    if (
      svgX >= node.x - padding &&
      svgX <= node.x + node.width + padding &&
      svgY >= node.y - padding &&
      svgY <= node.y + node.height + padding
    ) {
      return node.id
    }
  }
  return null
}

export function HeroSystemDiagram() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const [activeNodeId, setActiveNodeId] = useState<NodeId | null>(null)

  const highlightedEdgeIds = useMemo(() => {
    if (!activeNodeId) return new Set<string>()
    return new Set(edgesForNode(activeNodeId).map((edge) => edge.id))
  }, [activeNodeId])

  const caption = activeNodeId
    ? NODE_BY_ID[activeNodeId].detail
    : DEFAULT_CAPTION

  const isHovering = activeNodeId !== null

  useEffect(() => {
    const svg = svgRef.current
    if (!svg || prefersReducedMotion) return

    if (isHovering) {
      svg.pauseAnimations()
    } else {
      svg.unpauseAnimations()
    }
  }, [isHovering, prefersReducedMotion])

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const svg = event.currentTarget
    const point = svg.createSVGPoint()
    point.x = event.clientX
    point.y = event.clientY
    const local = point.matrixTransform(svg.getScreenCTM()?.inverse())
    setActiveNodeId(hitTestNode(local.x, local.y))
  }

  const handlePointerLeave = () => {
    setActiveNodeId(null)
  }

  return (
    <div
      className={cn(
        "relative w-full max-w-[420px] min-w-0 select-none",
        isHovering && "hero-diagram-is-hovering"
      )}
      aria-hidden
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-auto w-full text-on-surface"
        role="presentation"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <defs>
          <marker
            id="hero-diagram-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="currentColor" fillOpacity="0.45" />
          </marker>
          <marker
            id="hero-diagram-arrow-active"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="currentColor" />
          </marker>
        </defs>

        <g
          className={cn(
            "hero-diagram-orbits",
            !prefersReducedMotion && "hero-diagram-orbits-spin"
          )}
        >
          <circle
            cx={ORBIT_CX}
            cy={ORBIT_CY}
            r={198}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.14}
            strokeWidth={1}
          />
          <circle
            cx={ORBIT_CX}
            cy={ORBIT_CY}
            r={158}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.2}
            strokeWidth={1}
            strokeDasharray="4 10"
          />
          <line
            x1={ORBIT_CX}
            y1={ORBIT_CY - 198}
            x2={ORBIT_CX}
            y2={ORBIT_CY - 188}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={1.5}
          />
          <line
            x1={ORBIT_CX + 198}
            y1={ORBIT_CY}
            x2={ORBIT_CX + 188}
            y2={ORBIT_CY}
            stroke="currentColor"
            strokeOpacity={0.28}
            strokeWidth={1.5}
          />
        </g>

        {EDGES.map((edge) => {
          const active = highlightedEdgeIds.has(edge.id)

          return (
            <g key={edge.id}>
              <path
                d={edge.path}
                fill="none"
                stroke="currentColor"
                strokeWidth={active ? 2.25 : 1.75}
                strokeOpacity={active ? 1 : 0.42}
                strokeDasharray={edge.kind === "metrics" ? "5 4" : undefined}
                markerEnd={
                  active
                    ? "url(#hero-diagram-arrow-active)"
                    : "url(#hero-diagram-arrow)"
                }
                className="transition-[stroke-opacity,stroke-width] duration-200"
              />
              {edge.kind === "metrics" ? (
                <text
                  x="214"
                  y="194"
                  fill="var(--on-surface-variant)"
                  fontSize="10"
                  fontFamily="ui-monospace, monospace"
                  opacity={
                    active || !isHovering ? (active ? 1 : 0.65) : 0
                  }
                  className="transition-opacity duration-200"
                >
                  p95
                </text>
              ) : null}
            </g>
          )
        })}

        {NODES.map((node) => {
          const active = activeNodeId === node.id
          const connected =
            activeNodeId !== null &&
            edgesForNode(activeNodeId).some(
              (edge) => edge.from === node.id || edge.to === node.id
            )
          const dimmed = activeNodeId !== null && !active && !connected

          return (
            <g key={node.id} className="cursor-pointer">
              <rect
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                rx={12}
                fill={
                  active
                    ? "color-mix(in srgb, var(--on-surface) 8%, transparent)"
                    : "var(--surface-container-low)"
                }
                stroke={
                  active
                    ? "currentColor"
                    : connected
                      ? "color-mix(in srgb, var(--on-surface) 55%, transparent)"
                      : "var(--outline-variant)"
                }
                strokeWidth={1.5}
                opacity={dimmed ? 0.45 : 1}
                className="transition-[fill,stroke,opacity] duration-200"
              />
              <text
                x={node.x + node.width / 2}
                y={node.y + node.height / 2 + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={
                  dimmed ? "var(--on-surface-variant)" : "currentColor"
                }
                fontSize="12"
                fontFamily="ui-monospace, monospace"
                fontWeight={500}
                className="pointer-events-none transition-[fill] duration-200"
              >
                {node.label}
              </text>
            </g>
          )
        })}

        <path id="hero-signal-path" d={SIGNAL_PATH} fill="none" stroke="none" />

        {!prefersReducedMotion ? (
          <circle
            r={4.5}
            fill="currentColor"
            className="hero-diagram-signal"
          >
            <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
              <mpath href="#hero-signal-path" />
            </animateMotion>
          </circle>
        ) : null}
      </svg>

      <p
        className={cn(
          "mt-space-sm min-h-[1.25rem] w-full min-w-0 text-center font-mono text-label-mono-sm transition-colors duration-200",
          activeNodeId ? "text-on-surface" : "text-muted-foreground"
        )}
      >
        {caption}
      </p>
    </div>
  )
}
