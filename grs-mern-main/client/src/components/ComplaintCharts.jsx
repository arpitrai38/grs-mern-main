import React, { useState, useMemo } from 'react';
import { FaChartBar, FaChartPie, FaCheckCircle, FaClock, FaExclamationCircle } from 'react-icons/fa';

const ComplaintCharts = ({ complaints = [], title = "Grievance Analytics" }) => {
  const [metricMode, setMetricMode] = useState('status'); // 'status' | 'category' | 'monthly'

  // 1. Aggregate Status Stats
  const statusStats = useMemo(() => {
    const counts = { closed: 0, pending: 0, notProcessed: 0 };
    complaints.forEach((c) => {
      if (c.status === 'closed') counts.closed++;
      else if (c.status === 'pending') counts.pending++;
      else counts.notProcessed++;
    });

    const total = complaints.length;
    return [
      {
        id: 'closed',
        label: 'Resolved',
        fullLabel: 'Resolved / Closed',
        count: counts.closed,
        percent: total > 0 ? Math.round((counts.closed / total) * 100) : 0,
        color: '#10B981',
        icon: <FaCheckCircle />
      },
      {
        id: 'pending',
        label: 'Pending',
        fullLabel: 'In Progress / Pending',
        count: counts.pending,
        percent: total > 0 ? Math.round((counts.pending / total) * 100) : 0,
        color: '#F59E0B',
        icon: <FaClock />
      },
      {
        id: 'notProcessed',
        label: 'In Review',
        fullLabel: 'Awaiting Action / In Review',
        count: counts.notProcessed,
        percent: total > 0 ? Math.round((counts.notProcessed / total) * 100) : 0,
        color: '#3E3FD8',
        icon: <FaExclamationCircle />
      }
    ];
  }, [complaints]);

  // 2. Aggregate Category / Department Stats
  const categoryStats = useMemo(() => {
    const catMap = {};
    complaints.forEach((c) => {
      const catName = c.complaintType?.name || 'General';
      catMap[catName] = (catMap[catName] || 0) + 1;
    });

    const palette = ['#3E3FD8', '#EF8B8D', '#10B981', '#F59E0B', '#6366F1', '#EC4899', '#14B8A6'];
    const total = complaints.length;
    const entries = Object.entries(catMap).sort((a, b) => b[1] - a[1]);

    if (entries.length === 0) {
      return [
        { id: 'empty', label: 'No Data', fullLabel: 'No Department Data', count: 0, percent: 0, color: '#CBD5E1' }
      ];
    }

    return entries.map(([name, count], idx) => ({
      id: name,
      label: name.length > 14 ? `${name.slice(0, 12)}…` : name,
      fullLabel: name,
      count,
      percent: total > 0 ? Math.round((count / total) * 100) : 0,
      color: palette[idx % palette.length]
    }));
  }, [complaints]);

  // 3. Aggregate Last 6 Months Trend
  const monthlyStats = useMemo(() => {
    const now = new Date();
    const months = [];
    const palette = ['#6366F1', '#3E3FD8', '#14B8A6', '#10B981', '#F59E0B', '#EF8B8D'];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-US', { month: 'short' });
      months.push({
        key,
        id: key,
        label,
        fullLabel: d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        count: 0,
        color: palette[(5 - i) % palette.length]
      });
    }

    complaints.forEach((c) => {
      if (!c.createdAt) return;
      const d = new Date(c.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const bucket = months.find((m) => m.key === key);
      if (bucket) bucket.count++;
    });

    const total = complaints.length;
    return months.map((m) => ({
      ...m,
      percent: total > 0 ? Math.round((m.count / total) * 100) : 0
    }));
  }, [complaints]);

  const activeStats =
    metricMode === 'status'
      ? statusStats
      : metricMode === 'category'
        ? categoryStats
        : monthlyStats;

  const totalCount = complaints.length;
  const maxCount = Math.max(...activeStats.map((s) => s.count), 4);
  const yTicks = [maxCount, Math.ceil(maxCount * 0.75), Math.ceil(maxCount * 0.5), Math.ceil(maxCount * 0.25), 0];

  const resolutionRate = totalCount > 0
    ? Math.round((statusStats[0].count / totalCount) * 100)
    : 0;

  // SVG Donut Slices calculation
  const donutSlices = useMemo(() => {
    if (totalCount === 0) return [];
    let accumulatedAngle = 0;
    const radius = 68;
    const circumference = 2 * Math.PI * radius;

    return activeStats
      .filter((item) => item.count > 0)
      .map((item) => {
        const sliceLength = (item.count / totalCount) * circumference;
        const strokeDashoffset = -accumulatedAngle;
        accumulatedAngle += sliceLength;
        return {
          ...item,
          strokeDasharray: `${sliceLength} ${circumference}`,
          strokeDashoffset
        };
      });
  }, [activeStats, totalCount]);

  return (
    <div className="card" style={{ marginBottom: '2.25rem', padding: '1.75rem' }}>
      {/* Analytics Top Header & Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.75rem',
        paddingBottom: '1.15rem',
        borderBottom: '1px solid var(--border)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '1.35rem', margin: 0 }}>{title}</h3>
            <span style={{
              fontSize: '0.76rem',
              fontWeight: '800',
              background: 'var(--success-bg)',
              color: '#065F46',
              padding: '3px 10px',
              borderRadius: 'var(--radius-pill)'
            }}>
              {resolutionRate}% Resolution Rate
            </span>
          </div>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Side-by-side Bar Graph & Pie Chart across {totalCount} total {totalCount === 1 ? 'case' : 'cases'}
          </span>
        </div>

        {/* Dimension Switcher */}
        <div style={{
          display: 'flex',
          background: 'var(--bg-page)',
          padding: '4px',
          borderRadius: 'var(--radius-pill)',
          border: '1px solid var(--border)',
          flexWrap: 'wrap',
          gap: '2px'
        }}>
          {[
            { id: 'status', label: 'By Status' },
            { id: 'category', label: 'By Department' },
            { id: 'monthly', label: 'Monthly Trend' }
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setMetricMode(mode.id)}
              style={{
                border: 'none',
                background: metricMode === mode.id ? 'var(--primary)' : 'transparent',
                color: metricMode === mode.id ? '#FFFFFF' : 'var(--text-body)',
                padding: '0.38rem 0.9rem',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.82rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-side Bar Graph & Pie Chart */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.75rem',
        alignItems: 'stretch'
      }}>
        {/* LEFT: Vertical Column Bar Graph */}
        <div style={{
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.98rem' }}>
              <FaChartBar style={{ color: 'var(--primary)' }} />
              <span>Bar Graph</span>
            </div>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              Case Count
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'stretch', flex: 1, minHeight: '220px' }}>
            {/* Y-Axis Scale */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              paddingBottom: '2.2rem',
              paddingTop: '0.5rem',
              fontSize: '0.72rem',
              fontWeight: '700',
              color: 'var(--text-muted)',
              textAlign: 'right',
              minWidth: '24px'
            }}>
              {yTicks.map((tick, idx) => (
                <span key={idx}>{tick}</span>
              ))}
            </div>

            {/* Plot Area with Gridlines + Bars */}
            <div style={{
              flex: 1,
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end'
            }}>
              {/* Horizontal Gridlines */}
              <div style={{
                position: 'absolute',
                inset: '0.5rem 0 2.2rem 0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                pointerEvents: 'none'
              }}>
                {yTicks.map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      borderBottom: idx === yTicks.length - 1 ? '1.5px solid var(--border)' : '1px dashed var(--border)',
                      width: '100%'
                    }}
                  />
                ))}
              </div>

              {/* Vertical Bars */}
              <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                gap: '0.65rem',
                height: '185px',
                padding: '0 0.35rem'
              }}>
                {activeStats.map((stat) => {
                  const heightPct = maxCount > 0 ? (stat.count / maxCount) * 100 : 0;
                  return (
                    <div
                      key={stat.id}
                      title={`${stat.fullLabel}: ${stat.count} (${stat.percent}%)`}
                      style={{
                        flex: 1,
                        maxWidth: '64px',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'flex-end'
                      }}
                    >
                      <span style={{
                        fontSize: '0.76rem',
                        fontWeight: '800',
                        color: 'var(--text-heading)',
                        marginBottom: '4px'
                      }}>
                        {stat.count}
                      </span>
                      <div style={{
                        width: '100%',
                        maxWidth: '38px',
                        height: `${stat.count > 0 ? Math.max(heightPct, 6) : 2}%`,
                        background: stat.count > 0 ? stat.color : '#E2E8F0',
                        borderRadius: '8px 8px 3px 3px',
                        transition: 'height 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                        boxShadow: stat.count > 0 ? '0 4px 10px rgba(15, 23, 42, 0.1)' : 'none'
                      }} />
                    </div>
                  );
                })}
              </div>

              {/* X-Axis Labels */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-around',
                gap: '0.4rem',
                paddingTop: '0.55rem',
                height: '2.2rem'
              }}>
                {activeStats.map((stat) => (
                  <div
                    key={stat.id}
                    title={stat.fullLabel}
                    style={{
                      flex: 1,
                      maxWidth: '72px',
                      textAlign: 'center',
                      fontSize: '0.73rem',
                      fontWeight: '700',
                      color: 'var(--text-body)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {stat.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: SVG Pie / Donut Chart + Legend */}
        <div style={{
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700', color: 'var(--text-heading)', fontSize: '0.98rem' }}>
              <FaChartPie style={{ color: 'var(--primary)' }} />
              <span>Pie Distribution</span>
            </div>
            <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              Share %
            </span>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap',
            flex: 1
          }}>
            {/* SVG Pie / Donut */}
            <div style={{ position: 'relative', width: '185px', height: '185px', flexShrink: 0 }}>
              <svg width="185" height="185" viewBox="0 0 200 200" style={{ transform: 'rotate(-90deg)' }}>
                <circle
                  cx="100"
                  cy="100"
                  r="68"
                  fill="transparent"
                  stroke="#E2E8F0"
                  strokeWidth="30"
                />
                {donutSlices.map((slice) => (
                  <circle
                    key={slice.id}
                    cx="100"
                    cy="100"
                    r="68"
                    fill="transparent"
                    stroke={slice.color}
                    strokeWidth="30"
                    strokeDasharray={slice.strokeDasharray}
                    strokeDashoffset={slice.strokeDashoffset}
                    style={{ transition: 'stroke-dashoffset 0.5s ease, stroke-dasharray 0.5s ease' }}
                  />
                ))}
              </svg>

              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '1.65rem', fontWeight: '800', color: 'var(--text-heading)', display: 'block', lineHeight: 1 }}>
                  {totalCount}
                </span>
                <span style={{ fontSize: '0.68rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Total
                </span>
              </div>
            </div>

            {/* Legend List */}
            <div style={{ flex: 1, minWidth: '175px', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {activeStats.map((stat) => (
                <div
                  key={stat.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '10px',
                    background: '#FFFFFF',
                    border: '1px solid var(--border)',
                    gap: '0.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
                    <span style={{
                      width: '11px',
                      height: '11px',
                      borderRadius: '3px',
                      backgroundColor: stat.color,
                      flexShrink: 0
                    }} />
                    <span style={{
                      fontWeight: '700',
                      fontSize: '0.82rem',
                      color: 'var(--text-heading)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {stat.fullLabel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
                    <strong style={{ fontSize: '0.86rem', color: 'var(--text-heading)' }}>{stat.count}</strong>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: '700',
                      color: 'var(--text-muted)',
                      background: 'var(--bg-subtle)',
                      padding: '1px 6px',
                      borderRadius: '9999px'
                    }}>
                      {stat.percent}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintCharts;
