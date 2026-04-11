import React, { useState } from 'react';
import {
  Box,
  Typography,
  Switch,
  Slider,
  FormControlLabel,
  Card,
  CardContent,
  Grid,
  IconButton,
} from '@mui/material';
import {
  Lightbulb as LightbulbIcon,
  Brightness4 as BrightnessIcon,
  ColorLens as ColorIcon,
} from '@mui/icons-material';

function LightingControl() {
  const [lights, setLights] = useState({
    livingRoom: { on: true, brightness: 80 },
    kitchen: { on: false, brightness: 60 },
    bedroom: { on: true, brightness: 40 },
    bathroom: { on: false, brightness: 100 },
  });

  const handleLightToggle = (room) => {
    setLights(prev => ({
      ...prev,
      [room]: { ...prev[room], on: !prev[room].on }
    }));
  };

  const handleBrightnessChange = (room, value) => {
    setLights(prev => ({
      ...prev,
      [room]: { ...prev[room], brightness: value }
    }));
  };

  const rooms = [
    { key: 'livingRoom', name: 'Living Room', icon: <LightbulbIcon /> },
    { key: 'kitchen', name: 'Kitchen', icon: <LightbulbIcon /> },
    { key: 'bedroom', name: 'Bedroom', icon: <LightbulbIcon /> },
    { key: 'bathroom', name: 'Bathroom', icon: <LightbulbIcon /> },
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Lighting Control
      </Typography>
      
      <Grid container spacing={2}>
        {rooms.map((room) => (
          <Grid item xs={12} key={room.key}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ color: lights[room.key].on ? 'primary.main' : 'text.disabled' }}>
                      {room.icon}
                    </Box>
                    <Typography variant="h6">
                      {room.name}
                    </Typography>
                  </Box>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={lights[room.key].on}
                        onChange={() => handleLightToggle(room.key)}
                        color="primary"
                      />
                    }
                    label=""
                  />
                </Box>
                
                {lights[room.key].on && (
                  <Box sx={{ mt: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <BrightnessIcon fontSize="small" />
                      <Typography variant="body2" color="textSecondary">
                        Brightness: {lights[room.key].brightness}%
                      </Typography>
                    </Box>
                    <Slider
                      value={lights[room.key].brightness}
                      onChange={(_, value) => handleBrightnessChange(room.key, value)}
                      aria-label="Brightness"
                      min={0}
                      max={100}
                      sx={{ color: 'primary.main' }}
                    />
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
        <IconButton
          sx={{
            bgcolor: 'primary.main',
            color: 'white',
            '&:hover': { bgcolor: 'primary.dark' }
          }}
        >
          <ColorIcon />
        </IconButton>
        <Typography variant="body2" sx={{ alignSelf: 'center' }}>
          Color Control
        </Typography>
      </Box>
    </Box>
  );
}

export default LightingControl; 