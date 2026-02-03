import { App } from '../src/App';
import { counterSlice } from '../src/store';
import { configureStore } from '@reduxjs/toolkit';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';

// Helper to render with Redux
const renderWithRedux = (
    component: React.ReactElement,
) => {
    const store = configureStore({
        reducer: {
            counter: counterSlice.reducer,
        },
    });
    return {
        ...render(<Provider store={store}>{component}</Provider>),
        store,
    };
};

describe('App Component', () => {
    it('renders the title', () => {
        renderWithRedux(<App />);
        expect(screen.getByText(/ForgeTS React Template/i)).toBeInTheDocument();
    });

    it('increments counter on button click', () => {
        renderWithRedux(<App />);

        // Initial State is 0, stored in Redux
        expect(screen.getByText('0')).toBeInTheDocument();

        const incrementBtn = screen.getByText(/Increment/i);
        fireEvent.click(incrementBtn);

        expect(screen.getByText('1')).toBeInTheDocument();
    });
});
