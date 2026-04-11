import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for temperature over time
const temperatureData = [
  { time: '00:00', temp: 20 },
  { time: '02:00', temp: 19 },
  { time: '04:00', temp: 18 },
  { time: '06:00', temp: 19 },
  { time: '08:00', temp: 21 },
  { time: '10:00', temp: 23 },
  { time: '12:00', temp: 25 },
  { time: '14:00', temp: 26 },
  { time: '16:00', temp: 24 },
  { time: '18:00', temp: 22 },
  { time: '20:00', temp: 21 },
  { time: '22:00', temp: 20 },
];

function TemperatureWidget() {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Temperature Overview
      </Typography>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Current Temperature
              </Typography>
              <Typography variant="h4" component="div">
                23°C
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Humidity
              </Typography>
              <Typography variant="h4" component="div">
                65%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Target Temperature
              </Typography>
              <Typography variant="h4" component="div">
                22°C
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={temperatureData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="temp"
              stroke="#2196f3"
              strokeWidth={2}
              dot={{ fill: '#2196f3', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

export default TemperatureWidget; 