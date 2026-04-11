import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Slider,
  Button,
  Switch,
  FormControlLabel,
  Paper,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Thermostat as ThermostatIcon,
  Opacity as HumidityIcon,
  Air as AirIcon,
  AcUnit as AcIcon,
  WbSunny as HeatIcon,
  Schedule as ScheduleIcon,
  Settings as SettingsIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function Climate() {
  const [activeTab, setActiveTab] = useState(0);
  const [temperature, setTemperature] = useState(22);
  const [humidity, setHumidity] = useState(65);
  const [hvacMode, setHvacMode] = useState('auto');
  const [rooms, setRooms] = useState([
    {
      id: 1,
      name: 'Living Room',
      currentTemp: 23,
      targetTemp: 22,
      humidity: 65,
      hvacOn: true,
    },
    {
      id: 2,
      name: 'Kitchen',
      currentTemp: 21,
      targetTemp: 20,
      humidity: 60,
      hvacOn: true,
    },
    {
      id: 3,
      name: 'Bedroom',
      currentTemp: 20,
      targetTemp: 18,
      humidity: 70,
      hvacOn: false,
    },
    {
      id: 4,
      name: 'Bathroom',
      currentTemp: 24,
      targetTemp: 22,
      humidity: 75,
      hvacOn: true,
    },
  ]);

  const temperatureData = [
    { time: '00:00', temp: 20, humidity: 65 },
    { time: '02:00', temp: 19, humidity: 68 },
    { time: '04:00', temp: 18, humidity: 70 },
    { time: '06:00', temp: 19, humidity: 67 },
    { time: '08:00', temp: 21, humidity: 64 },
    { time: '10:00', temp: 23, humidity: 62 },
    { time: '12:00', temp: 25, humidity: 58 },
    { time: '14:00', temp: 26, humidity: 55 },
    { time: '16:00', temp: 24, humidity: 60 },
    { time: '18:00', temp: 22, humidity: 63 },
    { time: '20:00', temp: 21, humidity: 65 },
    { time: '22:00', temp: 20, humidity: 67 },
  ];

  const schedules = [
    { time: '07:00', temp: 22, mode: 'heat' },
    { time: '09:00', temp: 20, mode: 'auto' },
    { time: '18:00', temp: 23, mode: 'heat' },
    { time: '22:00', temp: 18, mode: 'cool' },
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleRoomTempChange = (roomId, value) => {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId
          ? { ...room, targetTemp: value }
          : room
      )
    );
  };

  const handleHvacToggle = (roomId) => {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId
          ? { ...room, hvacOn: !room.hvacOn }
          : room
      )
    );
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Climate Control
      </Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Overview" />
          <Tab label="Rooms" />
          <Tab label="Schedule" />
          <Tab label="Settings" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <Grid container spacing={3}>
          {/* Main Temperature Control */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <ThermostatIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
                <Typography variant="h3" gutterBottom>
                  {temperature}°C
                </Typography>
                <Typography variant="h6" color="textSecondary" gutterBottom>
                  Target Temperature
                </Typography>
                <Slider
                  value={temperature}
                  onChange={(_, value) => setTemperature(value)}
                  min={16}
                  max={30}
                  step={0.5}
                  marks={[
                    { value: 16, label: '16°' },
                    { value: 30, label: '30°' },
                  ]}
                  sx={{ mt: 3 }}
                />
                <Box sx={{ mt: 2 }}>
                  <Button variant="outlined" sx={{ mr: 1 }}>
                    <HeatIcon />
                  </Button>
                  <Button variant="outlined" sx={{ mr: 1 }}>
                    <AcIcon />
                  </Button>
                  <Button variant="outlined">
                    <AirIcon />
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Humidity Control */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <HumidityIcon sx={{ fontSize: 60, color: 'info.main', mb: 2 }} />
                <Typography variant="h3" gutterBottom>
                  {humidity}%
                </Typography>
                <Typography variant="h6" color="textSecondary" gutterBottom>
                  Humidity Level
                </Typography>
                <Slider
                  value={humidity}
                  onChange={(_, value) => setHumidity(value)}
                  min={30}
                  max={80}
                  step={5}
                  sx={{ mt: 3 }}
                />
                <Box sx={{ mt: 2 }}>
                  <Chip label="Optimal Range" color="success" />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* HVAC Status */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <AirIcon sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  HVAC System
                </Typography>
                <Chip label="Running" color="success" sx={{ mb: 2 }} />
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Mode: Auto
                </Typography>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  Fan Speed: Medium
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Filter: 85% Clean
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Temperature Chart */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  24-Hour Temperature & Humidity
                </Typography>
                <Box sx={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={temperatureData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="temp"
                        stroke="#2196f3"
                        strokeWidth={2}
                        name="Temperature (°C)"
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="humidity"
                        stroke="#00bcd4"
                        strokeWidth={2}
                        name="Humidity (%)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 1 && (
        <Grid container spacing={3}>
          {rooms.map((room) => (
            <Grid item xs={12} md={6} lg={3} key={room.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      {room.name}
                    </Typography>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={room.hvacOn}
                          onChange={() => handleHvacToggle(room.id)}
                        />
                      }
                      label=""
                    />
                  </Box>
                  
                  <Box sx={{ textAlign: 'center', mb: 2 }}>
                    <Typography variant="h4" color="primary">
                      {room.currentTemp}°C
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Current Temperature
                    </Typography>
                  </Box>

                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Target: {room.targetTemp}°C
                  </Typography>
                  <Slider
                    value={room.targetTemp}
                    onChange={(_, value) => handleRoomTempChange(room.id, value)}
                    min={16}
                    max={30}
                    step={0.5}
                    disabled={!room.hvacOn}
                  />

                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      Humidity: {room.humidity}%
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {activeTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Daily Schedule
                </Typography>
                <List>
                  {schedules.map((schedule, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <ScheduleIcon />
                      </ListItemIcon>
                      <ListItemText
                        primary={`${schedule.time} - ${schedule.temp}°C`}
                        secondary={`Mode: ${schedule.mode}`}
                      />
                      <IconButton size="small">
                        <SettingsIcon />
                      </IconButton>
                    </ListItem>
                  ))}
                </List>
                <Button variant="outlined" startIcon={<ScheduleIcon />}>
                  Add Schedule
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Energy Usage
                </Typography>
                <Box sx={{ textAlign: 'center', mb: 2 }}>
                  <Typography variant="h4" color="primary">
                    2.4 kWh
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Today's Usage
                  </Typography>
                </Box>
                <Typography variant="body2" color="textSecondary">
                  Monthly Average: 45 kWh
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Cost: $12.50
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  HVAC Settings
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Auto mode"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Smart scheduling"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="Eco mode"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Filter reminder"
                />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Comfort Settings
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Humidity control"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="Air purification"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Ventilation"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="UV sterilization"
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default Climate; 