import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import {
  Grid,
  Autocomplete,
  TextField,
  CircularProgress,
  Skeleton,
  Box,
  Typography
} from '@mui/material';
import MainCard from 'components/MainCard';
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import axios from 'axios';

export default function DashboardDefault() {
  const [stats, setStats] = useState(null);
  const [daysOnMarketRaw, setDaysOnMarketRaw] = useState(null);
  const [daysOnMarket, setDaysOnMarket] = useState([]);
  const [selectedLabels, setSelectedLabels] = useState([]);
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [portfolioAvg, setPortfolioAvg] = useState(null);
  const [unitsLeased, setUnitsLeased] = useState(null);
  const [aboveBelowRent, setAboveBelowRent] = useState(null);
  const [allocatedUnits, setAllocatedUnits] = useState(null);
  const [performanceDOM, setPerformanceDOM] = useState(null);
  const [unitsByLocation, setUnitsByLocation] = useState(null);
  const [unitsByBedrooms, setUnitsByBedrooms] = useState(null);
  const [agentFilter, setAgentFilter] = useState('');
  const navigate = useNavigate();

  const COLORS = ['#4dabf5', '#2196f3', '#ff9800', '#f44336', '#9c27b0'];

  useEffect(() => {
    const token = localStorage.getItem('rm_api_token');
    if (!token) {
      navigate('/');
      return;
    }

    const API = import.meta.env.VITE_APP_API_URL;

    axios.get(`${API}/api/dashboard/stats`).then(res => setStats(res.data));
    axios.get(`${API}/api/dashboard/days-on-market`).then(res => {
      setDaysOnMarketRaw(res.data);
      const labelsSet = new Set();
      res.data.forEach(agent => {
        Object.keys(agent.data).forEach(label => labelsSet.add(label));
      });
      setSelectedLabels(Array.from(labelsSet));
    });
    axios.get(`${API}/api/dashboard/portfolio-avg`).then(res => setPortfolioAvg(res.data));
    axios.get(`${API}/api/dashboard/units-leased`).then(res => setUnitsLeased(res.data));
    axios.get(`${API}/api/dashboard/above-below-rent`).then(res => setAboveBelowRent(res.data));
    axios.get(`${API}/api/dashboard/allocated-units`).then(res => setAllocatedUnits(res.data));
    axios.get(`${API}/api/dashboard/performance-dom`).then(res => setPerformanceDOM(res.data));
    axios.get(`${API}/api/dashboard/count-by-location`).then(res => setUnitsByLocation(res.data));
    axios.get(`${API}/api/dashboard/count-by-bedrooms`).then(res => setUnitsByBedrooms(res.data));
  }, [navigate]);

  const agentOptions = daysOnMarketRaw?.map(agent => agent.agent || 'Unknown Agent') || [];

  useEffect(() => {
    if (!daysOnMarketRaw) return;

    const filtered = daysOnMarketRaw
      .filter(agent =>
        selectedAgents.length === 0 || selectedAgents.includes(agent.agent || 'Unknown Agent')
      )
      .map(agent => {
        const filteredData = {};
        selectedLabels.forEach(label => {
          filteredData[label] = agent.data[label] || 0;
        });
        return {
          agent: agent.agent || 'Unknown Agent',
          ...filteredData
        };
      });

    setDaysOnMarket(filtered);
  }, [daysOnMarketRaw, selectedLabels, selectedAgents]);

  const handleLabelChange = (_, value) => setSelectedLabels(value);
  const handleAgentChange = (_, value) => setSelectedAgents(value);

  const filteredAllocatedUnits = useMemo(() => {
    if (!allocatedUnits) return [];
    return allocatedUnits
      .filter(unit => unit.name.toLowerCase().includes(agentFilter.toLowerCase()))
      .sort((a, b) => (a.units + (a.unallocated || 0)) - (b.units + (b.unallocated || 0)));
  }, [allocatedUnits, agentFilter]);

  const Loader = (
    <Box display="flex" justifyContent="center" alignItems="center" height={250}>
      <CircularProgress />
    </Box>
  );

  return (
    <Grid container rowSpacing={4.5} columnSpacing={2.75}>
      <Grid sx={{ mb: -2.25 }} size={12}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          Dashboard Overview
        </Typography>
      </Grid>

      <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }}>
        {stats ? (
          <AnalyticEcommerce title="Available Units" count={stats.units.toLocaleString()} percentage={12.5} extra="Last month" />
        ) : (
          <Skeleton variant="rectangular" height={120} />
        )}
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }}>
        {stats ? (
          <AnalyticEcommerce title="MLS Assignments" count={stats.buildings.toLocaleString()} percentage={10.2} extra="Last month" />
        ) : (
          <Skeleton variant="rectangular" height={120} />
        )}
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }}>
        {stats ? (
          <AnalyticEcommerce title="Leased Units/Week" count={stats.weekly_leasing.toLocaleString()} percentage={5.8} extra="Last month" />
        ) : (
          <Skeleton variant="rectangular" height={120} />
        )}
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }}>
        {stats ? (
          <AnalyticEcommerce title="Leased Units/Month" count={stats.monthly_leasing.toLocaleString()} percentage={5.8} extra="Last month" />
        ) : (
          <Skeleton variant="rectangular" height={120} />
        )}
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard title="Days on Market">
          {daysOnMarketRaw ? (
            <>
              <Autocomplete
                multiple
                options={Array.from(new Set(Object.keys(daysOnMarketRaw[0]?.data || {})))}
                value={selectedLabels}
                onChange={handleLabelChange}
                renderInput={(params) => <TextField {...params} label="Select Categories" variant="outlined" />}
                style={{ marginBottom: 16 }}
              />
              <Autocomplete
                multiple
                options={agentOptions}
                value={selectedAgents}
                onChange={handleAgentChange}
                renderInput={(params) => <TextField {...params} label="Select Agents" variant="outlined" />}
                style={{ marginBottom: 16 }}
              />

              {daysOnMarket.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={daysOnMarket} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="agent" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    {selectedLabels.map((label, idx) => (
                      <Bar
                        key={label}
                        dataKey={label}
                        stackId="a"
                        fill={COLORS[idx % COLORS.length]}
                        radius={[10, 10, 0, 0]}
                      />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <Box textAlign="center" py={5}>
                  <Typography>No data to display</Typography>
                </Box>
              )}
            </>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard title="Portfolio average leased by brokerage">
          {portfolioAvg ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={portfolioAvg}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="units" fill="#2196f3" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <MainCard title="Units Leased by Period">
          {unitsLeased ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={unitsLeased}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                {Object.keys(unitsLeased[0] || {})
                  .filter((k) => k !== 'month')
                  .map((broker, idx) => (
                    <Line
                      key={broker}
                      type="monotone"
                      dataKey={broker}
                      stroke={COLORS[idx % COLORS.length]}
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  ))}
              </LineChart>
            </ResponsiveContainer>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard title="Leased Above vs Below Market Rent">
          {aboveBelowRent ? (
            <ResponsiveContainer width="100%" height={500}>
              <BarChart
                data={[...aboveBelowRent].sort((a, b) => (a.above + a.below) - (b.above + b.below))}
                layout="vertical"
                margin={{ left: -25 }}
              >
                <XAxis type="number" />
                <YAxis
                  dataKey="brokerage"
                  type="category"
                  tick={{ angle: -45, textAnchor: 'end' }}
                  interval={0}
                  width={120}
                />
                <Tooltip />
                <Legend />
                <Bar dataKey="above" stackId="a" fill="#4caf50" radius={[10, 10, 0, 0]} />
                <Bar dataKey="below" stackId="a" fill="#f44336" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard title="Units allocated by agent">
          {allocatedUnits ? (
            <>
              <TextField
                placeholder="Filter agents"
                value={agentFilter}
                onChange={(e) => setAgentFilter(e.target.value)}
                variant="outlined"
                fullWidth
                style={{ marginBottom: 16 }}
              />
              <ResponsiveContainer width="100%" height={500}>
                <BarChart data={filteredAllocatedUnits} layout="vertical" margin={{ left: -25 }}>
                  <XAxis type="number" />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ angle: -45, textAnchor: 'end' }}
                    interval={0}
                    width={120}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="units" stackId="a" fill="#9c27b0" radius={[10, 10, 0, 0]} />
                  <Bar dataKey="unallocated" stackId="a" fill="#f50057" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>

      {/* New Chart: Units by Location */}
      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard title="Number of Units by Location">
          {unitsByLocation ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={unitsByLocation}>
                <XAxis dataKey="location" angle={-45} textAnchor="end" interval={0} height={100} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#1976d2" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>

      {/* New Chart: Units by Bedrooms */}
      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard title="Number of Units by Bedrooms">
          {unitsByBedrooms ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={unitsByBedrooms}>
                <XAxis dataKey="bedrooms" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#388e3c" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>

      <Grid size={{ xs: 12 }}>
        <MainCard title="Performance by Brokerage/Agent by DOM">
          {performanceDOM ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={performanceDOM.slice(1)}>
                <XAxis dataKey="brokerage" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} units`, 'Count']} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="dom"
                  stroke="#ff9800"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            Loader
          )}
        </MainCard>
      </Grid>
    </Grid>
  );
}
