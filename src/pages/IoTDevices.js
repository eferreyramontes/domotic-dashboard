import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Switch,
  Slider,
  FormControlLabel,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Fab,
} from '@mui/material';
import {
  Lightbulb as LightbulbIcon,
  Thermostat as ThermostatIcon,
  Speaker as SpeakerIcon,
  Tv as TvIcon,
  Kitchen as KitchenIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';

function IoTDevices() {
  const [devices, setDevices] = useState([
    {
      id: 1,
      name: 'Living Room Light',
      type: 'light',
      room: 'Living Room',
      status: 'online',
      on: true,
      brightness: 80,
      icon: <LightbulbIcon />,
    },
    {
      id: 2,
      name: 'Kitchen Light',
      type: 'light',
      room: 'Kitchen',
      status: 'online',
      on: false,
      brightness: 60,
      icon: <LightbulbIcon />,
    },
    {
      id: 3,
      name: 'Smart TV',
      type: 'entertainment',
      room: 'Living Room',
      status: 'online',
      on: true,
      volume: 45,
      icon: <TvIcon />,
    },
    {
      id: 4,
      name: 'Kitchen Speaker',
      type: 'speaker',
      room: 'Kitchen',
      status: 'offline',
      on: false,
      volume: 30,
      icon: <SpeakerIcon />,
    },
    {
      id: 5,
      name: 'Smart Oven',
      type: 'appliance',
      room: 'Kitchen',
      status: 'online',
      on: false,
      temperature: 180,
      icon: <KitchenIcon />,
    },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState(null);

  const handleDeviceToggle = (deviceId) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === deviceId
          ? { ...device, on: !device.on }
          : device
      )
    );
  };

  const handleBrightnessChange = (deviceId, value) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === deviceId
          ? { ...device, brightness: value }
          : device
      )
    );
  };

  const handleVolumeChange = (deviceId, value) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === deviceId
          ? { ...device, volume: value }
          : device
      )
    );
  };

  const handleEditDevice = (device) => {
    setSelectedDevice(device);
    setOpenDialog(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'success';
      case 'offline':
        return 'error';
      default:
        return 'warning';
    }
  };

  const getRoomDevices = (room) => {
    return devices.filter(device => device.room === room);
  };

  const rooms = [...new Set(devices.map(device => device.room))];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          IoT Devices
        </Typography>
        <Fab
          color="primary"
          aria-label="add device"
          onClick={() => setOpenDialog(true)}
        >
          <AddIcon />
        </Fab>
      </Box>

      {rooms.map((room) => (
        <Box key={room} sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            {room}
          </Typography>
          <Grid container spacing={3}>
            {getRoomDevices(room).map((device) => (
              <Grid item xs={12} md={6} lg={4} key={device.id}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ color: device.on ? 'primary.main' : 'text.disabled' }}>
                          {device.icon}
                        </Box>
                        <Box>
                          <Typography variant="h6">
                            {device.name}
                          </Typography>
                          <Chip
                            label={device.status}
                            color={getStatusColor(device.status)}
                            size="small"
                          />
                        </Box>
                      </Box>
                      <Box>
                        <IconButton size="small" onClick={() => handleEditDevice(device)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </Box>

                    <FormControlLabel
                      control={
                        <Switch
                          checked={device.on}
                          onChange={() => handleDeviceToggle(device.id)}
                          disabled={device.status === 'offline'}
                        />
                      }
                      label={device.on ? 'On' : 'Off'}
                    />

                    {device.on && device.type === 'light' && (
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" color="textSecondary" gutterBottom>
                          Brightness: {device.brightness}%
                        </Typography>
                        <Slider
                          value={device.brightness}
                          onChange={(_, value) => handleBrightnessChange(device.id, value)}
                          min={0}
                          max={100}
                          disabled={device.status === 'offline'}
                        />
                      </Box>
                    )}

                    {device.on && device.type === 'speaker' && (
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" color="textSecondary" gutterBottom>
                          Volume: {device.volume}%
                        </Typography>
                        <Slider
                          value={device.volume}
                          onChange={(_, value) => handleVolumeChange(device.id, value)}
                          min={0}
                          max={100}
                          disabled={device.status === 'offline'}
                        />
                      </Box>
                    )}

                    {device.type === 'appliance' && (
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" color="textSecondary">
                          Temperature: {device.temperature}°C
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ))}

      {/* Add/Edit Device Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedDevice ? 'Edit Device' : 'Add New Device'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Device Name"
            margin="normal"
            defaultValue={selectedDevice?.name || ''}
          />
          <TextField
            fullWidth
            label="Room"
            margin="normal"
            select
            defaultValue={selectedDevice?.room || ''}
          >
            <MenuItem value="Living Room">Living Room</MenuItem>
            <MenuItem value="Kitchen">Kitchen</MenuItem>
            <MenuItem value="Bedroom">Bedroom</MenuItem>
            <MenuItem value="Bathroom">Bathroom</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Device Type"
            margin="normal"
            select
            defaultValue={selectedDevice?.type || ''}
          >
            <MenuItem value="light">Light</MenuItem>
            <MenuItem value="speaker">Speaker</MenuItem>
            <MenuItem value="entertainment">Entertainment</MenuItem>
            <MenuItem value="appliance">Appliance</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            {selectedDevice ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default IoTDevices; 