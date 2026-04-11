import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Switch,
  FormControlLabel,
  Paper,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Videocam as CameraIcon,
  VideocamOff as CameraOffIcon,
  FiberManualRecord as RecordIcon,
  Stop as StopIcon,
  Fullscreen as FullscreenIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';

function Cameras() {
  const [activeTab, setActiveTab] = useState(0);
  const [cameras, setCameras] = useState([
    {
      id: 1,
      name: 'Front Door',
      location: 'Front Yard',
      status: 'online',
      recording: true,
      motionDetection: true,
      lastActivity: '2 min ago',
      image: 'https://via.placeholder.com/400x300/2196f3/ffffff?text=Front+Door+Camera',
    },
    {
      id: 2,
      name: 'Backyard',
      location: 'Back Garden',
      status: 'online',
      recording: false,
      motionDetection: true,
      lastActivity: '1 min ago',
      image: 'https://via.placeholder.com/400x300/4caf50/ffffff?text=Backyard+Camera',
    },
    {
      id: 3,
      name: 'Garage',
      location: 'Garage',
      status: 'offline',
      recording: false,
      motionDetection: false,
      lastActivity: '5 min ago',
      image: 'https://via.placeholder.com/400x300/f44336/ffffff?text=Garage+Camera+Offline',
    },
    {
      id: 4,
      name: 'Living Room',
      location: 'Indoor',
      status: 'online',
      recording: false,
      motionDetection: true,
      lastActivity: '30 sec ago',
      image: 'https://via.placeholder.com/400x300/ff9800/ffffff?text=Living+Room+Camera',
    },
  ]);

  const [motionEvents] = useState([
    {
      id: 1,
      camera: 'Front Door',
      time: '2 min ago',
      type: 'Motion Detected',
      severity: 'low',
    },
    {
      id: 2,
      camera: 'Backyard',
      time: '5 min ago',
      type: 'Person Detected',
      severity: 'high',
    },
    {
      id: 3,
      camera: 'Front Door',
      time: '10 min ago',
      type: 'Motion Detected',
      severity: 'low',
    },
  ]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleRecordingToggle = (cameraId) => {
    setCameras(prev =>
      prev.map(camera =>
        camera.id === cameraId
          ? { ...camera, recording: !camera.recording }
          : camera
      )
    );
  };

  const handleMotionToggle = (cameraId) => {
    setCameras(prev =>
      prev.map(camera =>
        camera.id === cameraId
          ? { ...camera, motionDetection: !camera.motionDetection }
          : camera
      )
    );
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

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Security Cameras
      </Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Live Feeds" />
          <Tab label="Recordings" />
          <Tab label="Motion Events" />
          <Tab label="Settings" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <Grid container spacing={3}>
          {cameras.map((camera) => (
            <Grid item xs={12} md={6} lg={4} key={camera.id}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={camera.image}
                  alt={camera.name}
                  sx={{ position: 'relative' }}
                />
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6">
                        {camera.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {camera.location}
                      </Typography>
                    </Box>
                    <Chip
                      label={camera.status}
                      color={getStatusColor(camera.status)}
                      size="small"
                    />
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={camera.recording ? <StopIcon /> : <RecordIcon />}
                      onClick={() => handleRecordingToggle(camera.id)}
                      disabled={camera.status === 'offline'}
                      color={camera.recording ? 'error' : 'primary'}
                    >
                      {camera.recording ? 'Stop' : 'Record'}
                    </Button>
                    <IconButton size="small">
                      <FullscreenIcon />
                    </IconButton>
                    <IconButton size="small">
                      <SettingsIcon />
                    </IconButton>
                  </Box>

                  <FormControlLabel
                    control={
                      <Switch
                        checked={camera.motionDetection}
                        onChange={() => handleMotionToggle(camera.id)}
                        disabled={camera.status === 'offline'}
                      />
                    }
                    label="Motion Detection"
                  />

                  <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                    Last activity: {camera.lastActivity}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {activeTab === 1 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Recorded Footage
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Today's Recordings</Typography>
                  <List>
                    <ListItem>
                      <ListItemIcon>
                        <CameraIcon />
                      </ListItemIcon>
                      <ListItemText
                        primary="Front Door - 2:30 PM"
                        secondary="Duration: 5 minutes"
                      />
                      <Button size="small">View</Button>
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CameraIcon />
                      </ListItemIcon>
                      <ListItemText
                        primary="Backyard - 1:45 PM"
                        secondary="Duration: 3 minutes"
                      />
                      <Button size="small">View</Button>
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Storage</Typography>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Used: 2.3 GB / 8 GB
                  </Typography>
                  <Box sx={{ width: '100%', bgcolor: 'grey.200', borderRadius: 1, height: 8 }}>
                    <Box
                      sx={{
                        width: '29%',
                        bgcolor: 'primary.main',
                        height: 8,
                        borderRadius: 1,
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      )}

      {activeTab === 2 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Recent Motion Events
          </Typography>
          <Card>
            <CardContent>
              <List>
                {motionEvents.map((event) => (
                  <ListItem key={event.id}>
                    <ListItemIcon>
                      <NotificationsIcon color={getSeverityColor(event.severity)} />
                    </ListItemIcon>
                    <ListItemText
                      primary={event.type}
                      secondary={`${event.camera} • ${event.time}`}
                    />
                    <Chip
                      label={event.severity}
                      color={getSeverityColor(event.severity)}
                      size="small"
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      )}

      {activeTab === 3 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recording Settings
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Auto-record on motion"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="24/7 recording"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="Audio recording"
                />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Notification Settings
                </Typography>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Motion alerts"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Person detection alerts"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="Sound alerts"
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default Cameras; 