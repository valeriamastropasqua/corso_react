import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    value: [{
            id: 0,
            name: 'Tokyo',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, amet.',
            imgURL: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            isVisited: true,
        },
        {
            id: 1,
            name: 'New York',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, amet.',
            imgURL: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            isVisited: false,
        },
        {
            id: 2,
            name: 'Rome',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, amet.',
            imgURL: 'https://plus.unsplash.com/premium_photo-1675975706513-9daba0ec12a8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            isVisited: false,
        },
        {
            id: 3,
            name: 'Sydney',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, amet.',
            imgURL: 'https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            isVisited: true,
        },
    ],
};

export const citiesSlice = createSlice({
    name: 'cities',
    initialState,
    reducers: {
        add: (state, action) => {
            // action.payload dovrebbe essere un oggetto { id, name, description, imgURL, isVisited }
            state.value.push(action.payload);
        },
        // Esempio extra opzionale:
        toggleVisited: (state, action) => {
            const id = action.payload;
            const city = state.value.find((c) => c.id === id);
            if (city) city.isVisited = !city.isVisited;
        },
    },
});

export const { add, toggleVisited } = citiesSlice.actions;
export const citiesReducer = citiesSlice.reducer;