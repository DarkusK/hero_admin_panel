
// Файл оставлен специально для будущего использования и памятки 


// import { heroesFetching,heroesFetched,heroesFetchingError } from "../components/heroesList/heroesSlice";
// import {filtersFetching, filtersFetched, filtersFetchingError} from '../components/heroesFilters/filterSlice';
// Actions для filters - объявляем ПЕРЕД thunk'ами, которые их используют
// export const filtersFetching = createAction("FILTERS_FETCHING");
// export const filtersFetched = createAction("FILTERS_FETCHED");
// export const filtersFetchingError = createAction("FILTERS_FETCHING_ERROR");
// export const activeFilterChanged = createAction("ACTIVE_FILTER_CHANGED");

// Thunk'и
// export const fetchHeroes = (request) => (dispatch) =>{
//     dispatch(heroesFetching());
    
//         .then(data => dispatch(heroesFetched(data)))
//         .catch(() => dispatch(heroesFetchingError()))

// }
// export const fetchFilter = (request)=>(dispatch)=>{
//     dispatch(filtersFetching());
       
//             .then(data => dispatch(filtersFetched(data)))
//             .catch(() => dispatch(filtersFetchingError()))
// }

// export const heroesFetching = () => {
//     return {
//         type: 'HEROES_FETCHING'
//     }
// }
// export const heroesFetching = createAction('HEROES_FETCHING');
// export const heroesFetched = (heroes) => {
//     return {
//         type: 'HEROES_FETCHED',
//         payload: heroes
//     }
// }
// export const heroesFetched = createAction('HEROES_FETCHED')
// export const heroesFetchingError = () => {
//     return {
//         type: 'HEROES_FETCHING_ERROR'
//     }
// }
// export const heroesFetchingError = createAction('HEROES_FETCHING_ERROR')
// export const filtersFetching = () => {
//     return {
//         type: 'FILTERS_FETCHING'
//     }
// }
// export const filtersFetched = (filters) => {
//     return {
//         type: 'FILTERS_FETCHED',
//         payload: filters
//     }
// }
//  export const filtersFetchingError = () => {
//     return {
//         type: 'FILTERS_FETCHING_ERROR'
//     }
// }


// export const activeFilterChanged = (filter) => {
//    return{
//         type: 'ACTIVE_FILTER_CHANGED',
//          payload: filter
//    }
// }
// export const activeFilterChanged = (filter) => (dispatch)=>{
//     setTimeout(()=>{
//             dispatch({
//                 type: 'ACTIVE_FILTER_CHANGED',
//             payload: filter
//             })
        
//     },1000)
// }

// export const heroCreated = (hero) => {
//     return {
//         type: 'HERO_CREATED',
//         payload: hero
//     }
// }
// export const heroCreated = createAction('HERO_CREATED')

// export const heroDeleted = (id) => {
//     return {
//         type: 'HERO_DELETED',
//         payload: id
//     }
// }
// export const heroDeleted = createAction('HERO_DELETED')