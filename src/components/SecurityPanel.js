import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Videocam as CameraIcon,
  Lock as LockIcon,
  LockOpen as UnlockIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

function SecurityPanel() {
  const [securityStatus, setSecurityStatus] = useState('armed');
  const [doors, setDoors] = useState({
    front: { locked: true, status: 'closed' },
    back: { locked: true, status: 'closed' },
    garage: { locked: false, status: 'open' },
  });

  const cameras = [
    { id: 1, name: 'Front Door', status: 'online', lastActivity: '2 min ago' },
    { id: 2, name: 'Backyard', status: 'online', lastActivity: '1 min ago' },
    { id: 3, name: 'Garage', status: 'offline', lastActivity: '5 min ago' },
  ];

  const handleSecurityToggle = () => {
    setSecurityStatus(securityStatus === 'armed' ? 'disarmed' : 'armed');
  };

  const handleDoorToggle = (door) => {
    setDoors(prev => ({
      ...prev,
      [door]: { ...prev[door], locked: !prev[door].locked }
    }));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">
          Security System
        </Typography>
        <Button
          variant="contained"
          color={securityStatus === 'armed' ? 'error' : 'success'}
          startIcon={securityStatus === 'armed' ? <LockIcon /> : <UnlockIcon />}
          onClick={handleSecurityToggle}
        >
          {securityStatus === 'armed' ? 'Disarm' : 'Arm'}
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Security Status */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <SecurityIcon color="primary" />
                <Typography variant="h6">System Status</Typography>
              </Box>
              <Chip
                label={securityStatus.toUpperCase()}
                color={securityStatus === 'armed' ? 'error' : 'success'}
                variant="filled"
                sx={{ mb: 2 }}
              />
              <Typography variant="body2" color="textSecondary">
                Last armed: Today 8:00 AM
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Door Status */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Door Status
              </Typography>
              <List dense>
                {Object.entries(doors).map(([door, status]) => (
                  <ListItem key={door} sx={{ px: 0 }}>
                    <ListItemIcon>
                      {status.locked ? <LockIcon color="success" /> : <UnlockIcon color="warning" />}
                    </ListItemIcon>
                    <ListItemText
                      primary={`${door.charAt(0).toUpperCase() + door.slice(1)} Door`}
                      secondary={`${status.locked ? 'Locked' : 'Unlocked'} • ${status.status}`}
                    />
                    <Button
                      size="small"
                      onClick={() => handleDoorToggle(door)}
                      variant="outlined"
                    >
                      {status.locked ? 'Unlock' : 'Lock'}
                    </Button>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Camera Status */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Cameras
              </Typography>
              <List dense>
                {cameras.map((camera) => (
                  <ListItem key={camera.id} sx={{ px: 0 }}>
                    <ListItemIcon>
                      <CameraIcon color={camera.status === 'online' ? 'success' : 'error'} />
                    </ListItemIcon>
                    <ListItemText
                      primary={camera.name}
                      secondary={`${camera.status} • ${camera.lastActivity}`}
                    />
                    <Chip
                      label={camera.status}
                      color={camera.status === 'online' ? 'success' : 'error'}
                      size="small"
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="System armed"
                    secondary="Today 8:00 AM"
                  />
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <WarningIcon color="warning" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Motion detected - Backyard camera"
                    secondary="Today 7:45 AM"
                  />
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Front door unlocked"
                    secondary="Today 7:30 AM"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default SecurityPanel; 