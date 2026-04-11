import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  LinearProgress,
} from '@mui/material';
import {
  Lightbulb as LightbulbIcon,
  Thermostat as ThermostatIcon,
  Security as SecurityIcon,
  Videocam as CameraIcon,
  Wifi as WifiIcon,
  Battery90 as BatteryIcon,
} from '@mui/icons-material';
import DeviceCard from '../components/DeviceCard';
import TemperatureWidget from '../components/TemperatureWidget';

function Dashboard() {
  const systemStats = [
    { label: 'Devices Online', value: '12/15', progress: 80, color: 'success' },
    { label: 'Battery Level', value: '85%', progress: 85, color: 'primary' },
    { label: 'WiFi Signal', value: 'Strong', progress: 95, color: 'success' },
    { label: 'Storage Used', value: '2.3/8GB', progress: 29, color: 'warning' },
  ];

  const quickActions = [
    { title: 'All Lights Off', icon: <LightbulbIcon />, color: 'primary' },
    { title: 'Arm Security', icon: <SecurityIcon />, color: 'error' },
    { title: 'Set Temperature', icon: <ThermostatIcon />, color: 'secondary' },
    { title: 'View Cameras', icon: <CameraIcon />, color: 'info' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>
      
      {/* System Status Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {systemStats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  {stat.label}
                </Typography>
                <Typography variant="h5" component="div" sx={{ mb: 1 }}>
                  {stat.value}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={stat.progress}
                  color={stat.color}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Quick Actions
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {quickActions.map((action, index) => (
          <Grid item xs={6} sm={3} key={index}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-2px)' },
              }}
            >
              <CardContent sx={{ textAlign: 'center', py: 3 }}>
                <Box sx={{ color: `${action.color}.main`, mb: 1 }}>
                  {action.icon}
                </Box>
                <Typography variant="body2">
                  {action.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Device Status Overview */}
      <Typography variant="h5" gutterBottom>
        Device Status
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6} lg={3}>
          <DeviceCard
            title="Living Room"
            status="Online"
            icon={<LightbulbIcon />}
            value="23°C"
            color="primary"
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <DeviceCard
            title="Kitchen"
            status="Online"
            icon={<ThermostatIcon />}
            value="21°C"
            color="secondary"
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <DeviceCard
            title="Bedroom"
            status="Offline"
            icon={<LightbulbIcon />}
            value="Off"
            color="error"
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <DeviceCard
            title="Security"
            status="Armed"
            icon={<SecurityIcon />}
            value="Active"
            color="success"
          />
        </Grid>
      </Grid>

      {/* Temperature Chart */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 2, height: 400 }}>
            <TemperatureWidget />
          </Paper>
        </Grid>
        
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="textSecondary">
                • Living room lights turned on (2 min ago)
              </Typography>
              <Typography variant="body2" color="textSecondary">
                • Temperature adjusted to 22°C (5 min ago)
              </Typography>
              <Typography variant="body2" color="textSecondary">
                • Security system armed (10 min ago)
              </Typography>
              <Typography variant="body2" color="textSecondary">
                • Motion detected in backyard (15 min ago)
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard; 