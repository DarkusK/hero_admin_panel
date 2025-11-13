import { createAsyncThunk,createSlice,createEntityAdapter,createSelector  } from "@reduxjs/toolkit";
import { useHttp } from "../../hooks/http.hook";

const heroesAdapter = createEntityAdapter();

// const initialState = {
//     heroes: [],
//     heroesLoadingStatus: 'idle',
// }
const initialState = heroesAdapter.getInitialState({
    heroesLoadingStatus: 'idle'
}
)
export const fetchHeroes = createAsyncThunk(
    'heroes/fetchHeroes',
    async () => {
        const {request} = useHttp();
        return await request("http://localhost:3001/heroes"); 
    }
);
const heroesSlice = createSlice({ 
    name: 'heroes',
    initialState,
    reducers:{
        heroCreated: (state,action)=>{
            heroesAdapter.addOne(state, action.payload)
        },
        heroDeleted: (state,action)=>{
            heroesAdapter.removeOne(state, action.payload)
        },

    },
    extraReducers: (builder)=>{
        builder
            .addCase(fetchHeroes.pending, state=>{state.heroesLoadingStatus = 'loading'})
            .addCase(fetchHeroes.fulfilled, (state,action) => {
                state.heroesLoadingStatus = 'idle';
                heroesAdapter.setAll(state, action.payload)
            })
            .addCase(fetchHeroes.rejected,state =>{ state.heroesLoadingStatus = 'error'} )
    }
}
);
// const heroes = createReducer(initialState, builder =>{
//     builder
//         .addCase(heroesFetching, state=>{
//             state.heroesLoadingStatus = 'loading'
//         })
//         .addCase(heroesFetched, (state,action)=>{
//             state.heroesLoadingStatus = 'idle';
//             state.heroes = action.payload;
//         })
//         .addCase(heroesFetchingError, state =>{
//             state.heroesLoadingStatus = 'error'
//         })
//         .addCase(heroCreated,(state,action)=>{
//             state.heroes.push(action.payload)
//         })
//         .addCase(heroDeleted, (state,action)=>{
//             state.heroes = state.heroes.filter(item => item.id !== action.payload)
//         })
//         .addDefaultCase(()=>{})
// })
const {actions, reducer} = heroesSlice;

export default reducer;

const {selectAll} = heroesAdapter.getSelectors(state => state.heroes)

export const filteredHeroesSelector = createSelector(
    (state) => state.filters.activeFilter,
    selectAll,
    (filter, heroes) =>{
        if (filter === 'all')
            {
                return heroes;
            }else{
                return heroes.filter(item => item.element === filter)
            }
    }
)

export const {
    heroCreated,
    heroDeleted

} = actions