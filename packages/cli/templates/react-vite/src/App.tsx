import { RootState, increment, decrement } from './store';
import { Container, Typography, Button, Box, Paper } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';

export const App = () => {
    const count = useSelector((state: RootState) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
            <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h3" component="h1" gutterBottom className="text-blue-500">
                    ForgeTS React Template
                </Typography>
                <Typography variant="body1" paragraph>
                    Vite + React + Redux + MUI + Tailwind
                </Typography>

                <Box sx={{ my: 4 }}>
                    <Typography variant="h2" sx={{ mb: 2 }}>
                        {count}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                        <Button variant="contained" color="primary" onClick={() => dispatch(increment())}>
                            Increment
                        </Button>
                        <Button variant="outlined" color="secondary" onClick={() => dispatch(decrement())}>
                            Decrement
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};
